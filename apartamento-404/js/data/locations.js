(function (global) {
  "use strict";

  global.VN = global.VN || {};

  global.VN.Locations = {
    apt_protagonista: {
      id: "apt_protagonista",
      name: "Seu Apartamento (Home Office)",
      shortName: "Apt. 402 (Home Office)",
      bgClass: "bg-apt-protagonista",
      bgImage: "assets/bg/apt_protagonista.jpg",
      requiredComfortStep: 0,
      atmosphere: {
        0: "Luz fria da manhã atravessando a persiana. O notebook aguarda na escrivaninha.",
        1: "Silêncio produtivo da tarde. O ruído distante do trânsito sobe pela janela.",
        2: "Abajur aceso sobre a mesa. O apartamento ao lado parece silencioso."
      },
      actions: [
        { id: "work_home_office", label: "Trabalhar (Home Office)", costLabel: "1 turno | -35 Energia | +R$ 120" },
        { id: "cook_meal", label: "Preparar refeição", costLabel: "1 turno | -1 Despensa | +20 Energia" },
        { id: "rest_apt", label: "Descansar / Dormir", costLabel: "1 turno | +50 Energia" },
        { id: "check_messages", label: "Verificar bilhetes e mensagens", costLabel: "Sem custo de turno", freeAction: true },
        { id: "send_late_notice", label: "Avisar Olga: trabalho até tarde", costLabel: "Sem custo | Requer Confiança 35+", freeAction: true }
      ]
    },
    corredor: {
      id: "corredor",
      name: "Corredor do 4º Andar",
      shortName: "Corredor do Prédio",
      bgClass: "bg-corredor",
      bgImage: "assets/bg/corredor.jpg",
      requiredComfortStep: 0,
      atmosphere: {
        0: "A lâmpada fluorescente zumbe baixo. A porta 404 tem um capacho escuro e gasto.",
        1: "Cheiro de café vindo de algum andar inferior. O corredor está vazio.",
        2: "Penumbra calma. Uma fresta de luz âmbar escapa por baixo da porta 404."
      },
      actions: [
        { id: "knock_olga_door", label: "Bater suavemente na porta 404", costLabel: "1 turno | Cena" },
        { id: "offer_gift_olga", label: "Oferecer um presente na porta 404", costLabel: "1 turno | Requer item" },
        { id: "check_hallway", label: "Observar o corredor e correspondências", costLabel: "1 turno" }
      ]
    },
    apt_olga: {
      id: "apt_olga",
      name: "Apartamento 404 — Sala (Olga)",
      shortName: "Apt. 404: Sala",
      bgClass: "bg-apt-olga",
      bgImage: "assets/bg/apt_olga.jpg",
      requiredComfortStep: 1,
      atmosphere: {
        0: "Cortinas pesadas mantêm a sala em meia-luz. Pilhas de livros cobrem a mesa.",
        1: "Aroma discreto de chá e papel antigo. Música instrumental baixa ao fundo.",
        2: "Apenas uma luminária âmbar acesa perto da estante."
      },
      actions: [
        { id: "talk_olga_apt", label: "Conversar com Olga na sala", costLabel: "1 turno | Cena" },
        { id: "offer_gift_olga", label: "Entregar um presente", costLabel: "1 turno | Requer item" },
        { id: "observe_bookshelf", label: "Observar a estante de livros", costLabel: "Sem custo de turno", freeAction: true },
        { id: "olga_study_help", label: "Ajudar nos estudos de Olga", costLabel: "1 turno | Marco: dias 15 a 21" }
      ]
    },
    apt_olga_cozinha: {
      id: "apt_olga_cozinha",
      name: "Apartamento 404 — Cozinha",
      shortName: "Apt. 404: Cozinha",
      bgClass: "bg-apt-olga-cozinha",
      bgImage: "assets/bg/apt_olga_cozinha.jpg",
      requiredComfortStep: 1,
      requiredTrust: 32,
      requiredAffection: 15,
      unlockHint: "Confiança 32+ e Afeição 15+",
      atmosphere: {
        0: "Chaleira metálica sobre o fogão compacto e duas canecas escuras no escorredor.",
        1: "Luz suave entrando pela janela estreita sobre a pia.",
        2: "Cheiro de camomila recém-passada e o som fino da chuva no vidro."
      },
      actions: [
        { id: "olga_kitchen_scene", label: "Preparar chá e conversar na cozinha", costLabel: "1 turno | Cena" },
        { id: "offer_gift_olga", label: "Entregar um presente", costLabel: "1 turno | Requer item" },
        { id: "observe_mugs", label: "Observar as canecas do escorredor", costLabel: "Sem custo de turno", freeAction: true },
        { id: "cook_together", label: "Cozinhar juntos", costLabel: "1 turno | Requer kit de cozinha" }
      ]
    },
    apt_olga_banheiro: {
      id: "apt_olga_banheiro",
      name: "Apartamento 404 — Banheiro",
      shortName: "Apt. 404: Banheiro",
      bgClass: "bg-apt-olga-banheiro",
      bgImage: "assets/bg/apt_olga_banheiro.jpg",
      requiredComfortStep: 2,
      requiredTrust: 48,
      requiredAffection: 28,
      unlockHint: "Confiança 48+ e Afeição 28+",
      atmosphere: {
        0: "Azulejos escuros, iluminação quente baixa e frascos organizados junto à pia.",
        1: "Silêncio abafado e aroma leve de lavanda e alecrim.",
        2: "Espelho levemente embaçado sob a luz âmbar da arandela."
      },
      actions: [
        { id: "olga_bathroom_scene", label: "Ajudar Olga a relaxar / momento de cuidado", costLabel: "1 turno | Cena" },
        { id: "observe_bottles", label: "Observar os frascos junto à pia", costLabel: "Sem custo de turno", freeAction: true }
      ]
    },
    apt_olga_quarto: {
      id: "apt_olga_quarto",
      name: "Apartamento 404 — Quarto de Olga",
      shortName: "Apt. 404: Quarto",
      bgClass: "bg-apt-olga-quarto",
      bgImage: "assets/bg/apt_olga_quarto.jpg",
      requiredComfortStep: 2,
      requiredTrust: 58,
      requiredAffection: 42,
      unlockHint: "Confiança 58+ e Afeição 42+",
      atmosphere: {
        0: "Meia-luz íntima. Roupas de cama em carvão e bordô, estante lotada de poesia.",
        1: "Escrivaninha cheia de cadernos, óculos reserva e um abajur de luz quente.",
        2: "Música baixa no fone conectado à caixa pequena. O refúgio mais pessoal de Olga."
      },
      actions: [
        { id: "olga_bedroom_scene", label: "Ficar com Olga no quarto", costLabel: "1 turno | Cena" },
        { id: "offer_gift_olga", label: "Entregar um presente", costLabel: "1 turno | Requer item" },
        { id: "observe_notebooks", label: "Observar os cadernos da escrivaninha", costLabel: "Sem custo de turno", freeAction: true }
      ]
    },
    lavanderia: {
      id: "lavanderia",
      name: "Lavanderia Coletiva",
      shortName: "Lavanderia Coletiva",
      bgClass: "bg-lavanderia",
      bgImage: "assets/bg/lavanderia.jpg",
      requiredComfortStep: 0,
      atmosphere: {
        0: "O som ritmado das máquinas preenche o subsolo vazio.",
        1: "Vapor leve e cheiro de sabão neutro. Poucos moradores descem neste horário.",
        2: "Iluminação azulada e silenciosa. Horário em que Olga costuma lavar roupas sem esbarrar em ninguém."
      },
      actions: [
        { id: "do_laundry", label: "Lavar roupas / observar o movimento", costLabel: "1 turno | -10 Energia" }
      ]
    },
    telhado: {
      id: "telhado",
      name: "Telhado do Prédio",
      shortName: "Telhado do Prédio",
      bgClass: "bg-telhado",
      bgImage: "assets/bg/telhado.jpg",
      requiredComfortStep: 3,
      atmosphere: {
        0: "Vento fresco e céu claro sobre os prédios vizinhos.",
        1: "Luz dourada inclinada batendo no concreto da mureta.",
        2: "Cidade iluminada ao longe, ar frio e silêncio acima do trânsito."
      },
      actions: [
        { id: "meet_rooftop", label: "Convidar Olga para o telhado / observar a cidade", costLabel: "1 turno | Cena" },
        { id: "breathe_rooftop", label: "Respirar ar puro sozinho", costLabel: "1 turno | +15 Energia" }
      ]
    },
    supermercado: {
      id: "supermercado",
      name: "Supermercado do Bairro",
      shortName: "Supermercado",
      bgClass: "bg-supermercado",
      bgImage: "assets/bg/supermercado.jpg",
      requiredComfortStep: 0,
      atmosphere: {
        0: "Corredores tranquilos logo após a abertura.",
        1: "Movimento moderado nos caixas e música ambiente repetitiva.",
        2: "Prateleiras meio vazias sob a luz branca do fim de expediente."
      },
      actions: [
        { id: "open_shop_supermercado", label: "Fazer compras no Supermercado", costLabel: "Abre catálogo | 1 turno ao comprar" }
      ]
    },
    farmacia: {
      id: "farmacia",
      name: "Farmácia da Esquina",
      shortName: "Farmácia",
      bgClass: "bg-farmacia",
      bgImage: "assets/bg/farmacia.jpg",
      requiredComfortStep: 0,
      atmosphere: {
        0: "Ambiente limpo, silencioso e cheiro de álcool e ervas.",
        1: "Atendimento calmo no balcão.",
        2: "Plantão noturno sob luz fria."
      },
      actions: [
        { id: "open_shop_farmacia", label: "Ver produtos na Farmácia", costLabel: "Abre catálogo | 1 turno ao comprar" }
      ]
    },
    cafeteria: {
      id: "cafeteria",
      name: "Cafeteria do Quarteirão",
      shortName: "Cafeteria",
      bgClass: "bg-cafeteria",
      bgImage: "assets/bg/cafeteria.jpg",
      requiredComfortStep: 0,
      atmosphere: {
        0: "Cheiro de grãos moídos e pão quente. Há uma pequena estante de livros usados ao fundo.",
        1: "Mesas de madeira ao fundo quase vazias.",
        2: "Poucos clientes lendo em silêncio antes de fechar."
      },
      actions: [
        { id: "open_shop_cafeteria", label: "Balcão e Estante de Sebo", costLabel: "Abre catálogo | 1 turno ao comprar" },
        { id: "invite_cafe_olga", label: "Chamar Olga para a mesa do fundo", costLabel: "1 turno | Passo 4" },
        { id: "drink_coffee", label: "Tomar um café e espairecer", costLabel: "1 turno | -R$ 18 | +15 Energia" }
      ]
    },
    terapeuta: {
      id: "terapeuta",
      name: "Clínica de Psicologia (Exterior)",
      shortName: "Clínica do Terapeuta",
      bgClass: "bg-terapeuta",
      bgImage: "assets/bg/terapeuta.jpg",
      requiredComfortStep: 4,
      atmosphere: {
        0: "Fachada discreta em uma rua arborizada.",
        1: "Silêncio acolhedor próximo à recepção.",
        2: "A clínica já encerrou o expediente."
      },
      actions: [
        { id: "accompany_therapy", label: "Acompanhar Olga até a clínica", costLabel: "1 turno | Cena" }
      ]
    }
  };

  global.VN.isLocationUnlocked = function (state, loc) {
    if (!loc) return false;
    if (state.olga.comfortZoneStep < (loc.requiredComfortStep || 0)) return false;
    if (loc.requiredTrust && state.olga.trust < loc.requiredTrust) return false;
    if (loc.requiredAffection && state.olga.affection < loc.requiredAffection) return false;
    return true;
  };
})(window);
