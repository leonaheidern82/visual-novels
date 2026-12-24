(function (global) {
  "use strict";

  global.VN = global.VN || {};

  var CLUE_CATALOG = {
    like_camomila: {
      id: "like_camomila",
      category: "likes",
      title: "Chá de camomila e lavanda",
      note: "Aroma frequente vindo do 404 à noite. Ajuda a desacelerar em períodos de insônia."
    },
    like_poesia: {
      id: "like_poesia",
      category: "likes",
      title: "Literatura simbolista e edições de sebo",
      note: "Olga recebe pacotes de sebos antigos e valoriza gestos ligados à leitura — fora de momentos de crise."
    },
    like_chocolate_amargo: {
      id: "like_chocolate_amargo",
      category: "likes",
      title: "Chocolate amargo (sem exagero de açúcar)",
      note: "Prefere sabores sóbrios; um doce discreto agrada quando ela não está se sentindo ignorada."
    },
    like_velas_sandalo: {
      id: "like_velas_sandalo",
      category: "likes",
      title: "Iluminação baixa e aroma de sândalo",
      note: "Luzes fluorescentes a incomodam; aromas amadeirados tornam o ambiente mais seguro."
    },
    like_insonia_cuidado: {
      id: "like_insonia_cuidado",
      category: "likes",
      title: "Insônia recorrente",
      note: "Ela passa madrugadas acordada. Itens relaxantes de farmácia só são bem recebidos quando já existe confiança."
    },
    like_cha_habitual: {
      id: "like_cha_habitual",
      category: "likes",
      title: "Ritual de chá das duas canecas",
      note: "Duas canecas sempre no escorredor do 404. Preparar chá em companhia, sem pressa, faz parte da rotina que ela valoriza."
    },
    like_esbocos_poesia: {
      id: "like_esbocos_poesia",
      category: "likes",
      title: "Esboços de poemas próprios",
      note: "Entre os cadernos do quarto há rascunhos de versos autografados. Ela só mostra quando se sente segura; elogios simples valem mais que análises."
    },
    like_cozinhar_juntos: {
      id: "like_cozinhar_juntos",
      category: "likes",
      title: "Cozinhar em companhia",
      note: "Preparar uma refeição a dois na cozinha do 404 devolve ânimo a ela sem exigir conversa constante."
    },
    contexto_canal_escrito: {
      id: "contexto_canal_escrito",
      category: "triggers",
      title: "Canal de comunicação escrita",
      note: "Bilhetes no capacho do 402 e, depois, mensagens no celular. Comunicação assíncrona respeita o ritmo dela e evita que silêncios sejam lidos como abandono."
    },
    contexto_marco_estudos: {
      id: "contexto_marco_estudos",
      category: "triggers",
      title: "Marco de entrega na universidade",
      note: "Na terceira semana do mês ela encerra um ciclo de trabalhos. Companhia para organizar referências reduz a angústia de retomar a faculdade."
    },
    like_validacao_calma: {
      id: "like_validacao_calma",
      category: "likes",
      title: "Escuta calma e validação sem julgamento",
      note: "Em crises, ouvir sem minimizar a dor nem fazer promessas vazias devolve segurança emocional."
    },
    dislike_multidoes: {
      id: "dislike_multidoes",
      category: "dislikes",
      title: "Conversas forçadas em locais movimentados",
      note: "Ela prefere usar a lavanderia à noite para evitar encontros casuais constrangedores."
    },
    dislike_cliches_romanticos: {
      id: "dislike_cliches_romanticos",
      category: "dislikes",
      title: "Clichês românticos chamativos (ex.: rosas vermelhas)",
      note: "Gestos excessivamente teatrais soam falsos ou invasivos e ativam sua desconfiança."
    },
    dislike_cafe_forte: {
      id: "dislike_cafe_forte",
      category: "dislikes",
      title: "Café expresso forte ou energéticos",
      note: "Aumentam a ansiedade e pioram as crises de insônia."
    },
    trigger_sumir: {
      id: "trigger_sumir",
      category: "triggers",
      title: "Silêncio prolongado ou sumiço sem aviso",
      note: "Passar dias sem contato dispara medo de abandono e retração defensiva."
    },
    trigger_promessa_quebrada: {
      id: "trigger_promessa_quebrada",
      category: "triggers",
      title: "Promessas quebradas",
      note: "Combinar de passar à noite e não aparecer confirma para ela a sensação de rejeição iminente."
    },
    trigger_invasao_precoce: {
      id: "trigger_invasao_precoce",
      category: "triggers",
      title: "Tentativas precoces de 'consertá-la' ou pressioná-la a sair",
      note: "Forçar saídas ou oferecer itens terapêuticos cedo demais faz com que ela se tranque por dias."
    },
    trigger_presente_em_crise: {
      id: "trigger_presente_em_crise",
      category: "triggers",
      title: "Presentes literários ou casuais durante uma crise",
      note: "Em momentos de dor aguda, tentar distraí-la com presentes pode parecer que você está ignorando o que ela sente."
    }
  };

  function unlockClue(state, clueId) {
    if (!CLUE_CATALOG[clueId]) return false;
    if (state.discoveredClues.indexOf(clueId) !== -1) return false;
    state.discoveredClues.push(clueId);
    return true;
  }

  function hasClue(state, clueId) {
    return state.discoveredClues.indexOf(clueId) !== -1;
  }

  function getCluesByCategory(state, category) {
    return state.discoveredClues
      .map(function (id) { return CLUE_CATALOG[id]; })
      .filter(function (clue) { return clue && clue.category === category; });
  }

  global.VN.Knowledge = {
    catalog: CLUE_CATALOG,
    unlockClue: unlockClue,
    hasClue: hasClue,
    getCluesByCategory: getCluesByCategory
  };
})(window);
