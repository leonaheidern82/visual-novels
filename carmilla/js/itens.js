/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Catálogo dos 24 objetos (consumo, medicina, ferramentas, chave e mementos).
   ============================================================================ */

(function () {
  DADOS.itens = {
    /* Consumo */
    calor: { nome: "Velas e Lenha Seca", categoria: "consumo", descricao: "Mantém os aposentos aquecidos na madrugada." },
    provisoes: { nome: "Provisões", categoria: "consumo", descricao: "Refeições prontas consumidas automaticamente na madrugada." },
    pao_centeio: { nome: "Pão de Centeio", categoria: "consumo", descricao: "Pão denso e rústico da despensa antiga.", uso: { provisoes: 2 }, nomeRegistro: "Consumiu pão de centeio." },
    vinho_antigo: { nome: "Vinho Tinto de Karnstein", categoria: "consumo", descricao: "Garrafa empoeirada de safra esquecida. Aquece o peito.", uso: { provisoes: 1, calor: 1 }, nomeRegistro: "Bebeu vinho antigo." },
    frutas_bosque: { nome: "Frutas do Bosque", categoria: "consumo", descricao: "Colhidas sob a névoa fria do vale.", uso: { provisoes: 1, vitalidade: 4 }, nomeRegistro: "Comeu frutas do bosque." },
    caca_fria: { nome: "Carne Defumada", categoria: "consumo", descricao: "Corte defumado obtido na taverna ou despensa.", uso: { provisoes: 3 }, nomeRegistro: "Comeu carne defumada." },

    /* Medicina */
    tonico_ferro: { nome: "Tônico de Ferro", categoria: "medicina", descricao: "Frasco escuro de sabor metálico. Combate a anemia.", uso: { anemia: -1, vitalidade: 8, flag: "tonico_hoje" }, nomeRegistro: "Tomou tônico de ferro." },
    bandagens_linho: { nome: "Bandagens de Linho", categoria: "medicina", descricao: "Linho limpo para estancar marcas no pulso ou pescoço.", uso: { anemia: -1, vitalidade: 6, flag: "tonico_hoje" }, nomeRegistro: "Aplicou bandagens de linho." },
    infusao_valeriana: { nome: "Infusão de Valeriana", categoria: "medicina", descricao: "Dissipa o torpor onírico das noites de Karnstein.", uso: { torpor: -2, vitalidade: 4 }, nomeRegistro: "Bebeu infusão de valeriana." },
    elixir_quente: { nome: "Elixir Quente", categoria: "medicina", descricao: "Mistura alquímica contra calafrios severos.", uso: { calafrio: -2, vitalidade: 5, flag: "elixir_hoje" }, nomeRegistro: "Tomou elixir quente." },
    sais_aromaticos: { nome: "Sais Aromáticos", categoria: "medicina", descricao: "Frasco de vidro lapidado para recuperar o fôlego.", uso: { vitalidade: 6, flag: "sais_hoje" }, nomeRegistro: "Usou sais aromáticos." },

    /* Ferramentas passivas (requer) */
    candelabro_prata: { nome: "Candelabro de Prata", categoria: "ferramenta", descricao: "Ilumina corredores e becos fechados pela névoa." },
    planta_castelo: { nome: "Planta do Castelo", categoria: "ferramenta", descricao: "Pergaminho antigo. Antecipa em 1 noite o desbloqueio de áreas." },
    chave_mestra: { nome: "Chave Mestra", categoria: "ferramenta", descricao: "Abre gavetas, cocheiras e portas sem ruído." },
    espelho_bolso: { nome: "Espelho de Bolso", categoria: "ferramenta", descricao: "Moldura de prata oxidada. Um objeto delicado diante de Carmilla." },
    amuleto_ametista: { nome: "Amuleto de Ametista", categoria: "ferramenta", descricao: "Protege contra crises de torpor e emboscadas." },
    corda_canhamo: { nome: "Corda de Cânhamo", categoria: "ferramenta", descricao: "Permite escalar muros nas vielas e no solar." },
    capa_escura: { nome: "Capa Escura", categoria: "ferramenta", descricao: "Ajuda a passar despercebido nas caçadas do vilarejo." },
    lenha_nobre: { nome: "Lenha Nobre", categoria: "ferramenta", descricao: "Restaura a lareira monumental do salão principal." },

    /* Progressão */
    chave_solar: { nome: "Chave do Solar", categoria: "ferramenta", descricao: "Abre os portões do Solar do Burgomestre a partir da Noite 25." },
    salvo_conduto: { nome: "Salvo-Conduto", categoria: "ferramenta", descricao: "Selo e passagem necessários para o preparo do trigésimo amanhecer." },

    /* Mementos */
    miniatura_mircalla: { nome: "Miniatura de Mircalla (1698)", categoria: "memento", descricao: "Retrato pintado há séculos com o rosto exato de Carmilla." },
    partitura_cravo: { nome: "Partitura de Cravo", categoria: "memento", descricao: "Melodia fúnebre em papel amarelado." },
    leitor_darkwave: { nome: "Leitor Portátil (Darkwave)", categoria: "memento", descricao: "Seu tocador moderno de bolso. Bateria escassa, mas cheio de post-punk." },
  };
})();
