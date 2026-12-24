(function (global) {
  "use strict";

  global.VN = global.VN || {};

  function pickNextScene(state, candidates) {
    for (var i = 0; i < candidates.length; i++) {
      if (state.seenScenes.indexOf(candidates[i]) === -1) {
        return candidates[i];
      }
    }
    var idx = (state.meta.day + state.meta.periodIndex) % candidates.length;
    return candidates[idx];
  }

  function advanceTurn(state) {
    var periods = global.VN.Constants.PERIOD_NAMES;

    if (state.meta.periodIndex < periods.length - 1) {
      state.meta.periodIndex += 1;
      if (global.VN.SaveSystem) global.VN.SaveSystem.autoSave();
      return { newDay: false, notices: [], triggeredEnding: false };
    }

    state.meta.periodIndex = 0;
    state.meta.day += 1;
    var notices = [];

    if (state.player.pantryFood > 0) {
      state.player.pantryFood -= 1;
    } else {
      state.player.energy = global.VN.State.clamp(state.player.energy - 20, 0, state.player.maxEnergy);
      notices.push("Sem comida na despensa: você acordou mais cansado (-20 Energia).");
    }

    if (state.player.energy <= 0) {
      state.player.exhaustionDays += 1;
      notices.push("Atenção: esgotamento crítico (" + state.player.exhaustionDays + "/3 dias).");
    } else {
      state.player.exhaustionDays = 0;
    }

    var psychNotices = global.VN.OlgaPsychology.processEndOfDay(state);
    notices = notices.concat(psychNotices);

    // Checagem de finais antecipados ou fim do Dia 30
    if (state.player.exhaustionDays >= 3) {
      global.VN.Engine.startScene("ending_exhaustion");
      return { newDay: true, notices: notices, triggeredEnding: true };
    }
    if (state.olga.trust <= 0) {
      global.VN.Engine.startScene("ending_closed_door");
      return { newDay: true, notices: notices, triggeredEnding: true };
    }
    if (state.meta.day > state.meta.maxDays) {
      state.meta.day = state.meta.maxDays;
      var endingId = global.VN.OlgaPsychology.evaluateFinalEnding(state);
      global.VN.Engine.startScene(endingId);
      return { newDay: true, notices: notices, triggeredEnding: true };
    }

    if (global.VN.SaveSystem) global.VN.SaveSystem.autoSave();
    return { newDay: true, notices: notices, triggeredEnding: false };
  }

  function findActionDef(state, actionId) {
    var loc = global.VN.Locations[state.meta.currentLocation];
    if (!loc) return null;
    for (var i = 0; i < loc.actions.length; i++) {
      if (loc.actions[i].id === actionId) return loc.actions[i];
    }
    return null;
  }

  function performAction(actionId, uiCallbacks) {
    var state = global.VN.State.data;
    if (state.meta.gameOver || global.VN.Engine.isSceneActive(state)) return;

    var actDef = findActionDef(state, actionId);
    var isFree = Boolean(actDef && actDef.freeAction);

    if (actionId === "open_shop_supermercado" && uiCallbacks && uiCallbacks.openShop) {
      uiCallbacks.openShop("supermercado", "Supermercado do Bairro");
      return;
    }
    if (actionId === "open_shop_farmacia" && uiCallbacks && uiCallbacks.openShop) {
      uiCallbacks.openShop("farmacia", "Farmácia da Esquina");
      return;
    }
    if (actionId === "open_shop_cafeteria" && uiCallbacks && uiCallbacks.openShop) {
      uiCallbacks.openShop("cafeteria", "Cafeteria e Estante de Sebo");
      return;
    }
    if (actionId === "offer_gift_olga" && uiCallbacks && uiCallbacks.openGift) {
      uiCallbacks.openGift();
      return;
    }

    var clamp = global.VN.State.clamp;
    state.olga.visible = false;
    var feedback = "";

    switch (actionId) {
      case "work_home_office":
        if (state.player.energy < 20) {
          state.ui.speaker = "Protagonista";
          state.ui.text = "Minha vista está embaçando de cansaço. Não vou conseguir entregar nada decente antes de descansar ou comer alguma coisa.";
          state.ui.feedback = "Energia insuficiente (mínimo 20).";
          return;
        }
        state.player.energy = clamp(state.player.energy - 35, 0, state.player.maxEnergy);
        var weekendPay = global.VN.State.isWeekend(state);
        state.player.money += weekendPay ? 90 : 120;
        state.ui.speaker = "Narrador";
        state.ui.text = weekendPay
          ? "No fim de semana as demandas diminuem: você encerra pendências leves pela manhã e libera a tarde sem culpa. O contrato remunera menos nos dias de folga forçada."
          : "Você passa o turno respondendo demandas remotas, revisando planilhas e ajustando entregas. O trabalho é cansativo, mas garante fôlego no orçamento.";
        feedback = weekendPay ? "+R$ 90,00 | -35 Energia" : "+R$ 120,00 | -35 Energia";
        break;

      case "cook_meal":
        if (state.player.pantryFood <= 0) {
          state.ui.speaker = "Narrador";
          state.ui.text = "A geladeira está praticamente vazia. Você precisa passar no supermercado antes.";
          state.ui.feedback = "Sem mantimentos na despensa.";
          return;
        }
        state.player.pantryFood -= 1;
        state.player.energy = clamp(state.player.energy + 20, 0, state.player.maxEnergy);
        state.ui.speaker = "Narrador";
        state.ui.text = "Você prepara uma refeição simples e quente. O cheiro caseiro quebra um pouco a rotina mecânica do home office.";
        feedback = "-1 Despensa | +20 Energia";
        break;

      case "rest_apt":
        state.player.energy = clamp(state.player.energy + 50, 0, state.player.maxEnergy);
        state.ui.speaker = "Narrador";
        state.ui.text = "Você fecha as cortinas e descansa sem olhar para o celular. O silêncio do prédio devolve parte do seu fôlego.";
        feedback = "+50 Energia";
        break;

      case "drink_coffee":
        if (state.player.money < 18) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Melhor economizar por enquanto; o saldo está apertado até para o café.";
          state.ui.feedback = "Saldo insuficiente.";
          return;
        }
        state.player.money -= 18;
        state.player.energy = clamp(state.player.energy + 15, 0, state.player.maxEnergy);
        state.ui.speaker = "Narrador";
        state.ui.text = "Você toma um café passado em uma mesa perto da janela, observando o movimento calmo da calçada. Pensa que, talvez um dia, Olga gostasse deste canto silencioso.";
        feedback = "-R$ 18,00 | +15 Energia";
        break;

      case "invite_cafe_olga":
        if (state.olga.comfortZoneStep < 4) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Ainda é cedo para convidar Olga para a cafeteria. Conquiste mais confiança e dê passos graduais primeiro (Passo 4 necessário).";
          state.ui.feedback = "Requer Zona de Conforto: Cafeteria / Terapeuta.";
          return;
        }
        if (state.olga.inCrisis) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Olga está em retração emocional hoje; melhor conversar com ela no prédio primeiro.";
          state.ui.feedback = "Olga está em crise.";
          return;
        }
        if (state.player.money < 24) {
          state.ui.speaker = "Narrador";
          state.ui.text = "O saldo está apertado demais para um encontro na cafeteria hoje. Melhor equilibrar as contas antes de propor a saída.";
          state.ui.feedback = "Saldo insuficiente (mínimo R$ 24,00).";
          return;
        }
        global.VN.Engine.startScene(state.flags.cafeDateDone ? "cafe_olga_reunion" : "cafe_olga_date");
        return;

      case "knock_olga_door": {
        var check = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!check.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = check.reason;
          feedback = "Sem resposta na porta 404.";
          break;
        }
        if (state.olga.inCrisis) {
          // Visita noturna cumpre a promessa, mesmo que a cena de crise intercepte o caminho.
          if (state.meta.periodIndex === 2) {
            state.flags.promisedToReturnTonight = false;
          }
          var crisisScene = pickNextScene(state, ["olga_crisis_intervention", "olga_crisis_splitting"]);
          global.VN.Engine.startScene(crisisScene);
          return;
        }
        if (state.meta.periodIndex === 2 && state.flags.promisedToReturnTonight) {
          global.VN.Engine.startScene("hallway_promise_kept");
          return;
        }
        if (!state.flags.metAtHallway) {
          global.VN.Engine.startScene("hallway_first_contact");
          return;
        }
        var hallwayPool = state.meta.periodIndex === 2
          ? ["hallway_rain_evening", "hallway_daily_chat"]
          : ["hallway_early_package", "hallway_daily_chat"];
        global.VN.Engine.startScene(pickNextScene(state, hallwayPool));
        return;
      }

      case "talk_olga_apt": {
        var aptCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!aptCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = aptCheck.reason;
          feedback = "Olga não recebeu visitas agora.";
          break;
        }
        if (state.olga.inCrisis) {
          // Mesma regra da porta: visita noturna cumpre a promessa do dia.
          if (state.meta.periodIndex === 2) {
            state.flags.promisedToReturnTonight = false;
          }
          var aptCrisis = pickNextScene(state, ["olga_crisis_splitting", "olga_crisis_intervention"]);
          global.VN.Engine.startScene(aptCrisis);
          return;
        }
        var aptPool = ["apt_olga_conversation"];
        if (!state.flags.fixedKitchenSink) aptPool.push("apt_olga_sink_help");
        aptPool.push("apt_olga_books_tea");
        global.VN.Engine.startScene(pickNextScene(state, aptPool));
        return;
      }


      case "olga_kitchen_scene": {
        var kCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!kCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = kCheck.reason;
          feedback = "Olga precisa de espaço agora.";
          break;
        }
        if (state.olga.inCrisis) {
          global.VN.Engine.startScene("olga_crisis_intervention");
          return;
        }
        var kPool = !state.flags.fixedKitchenSink ? ["apt_olga_sink_help", "olga_kitchen_tea"] : ["olga_kitchen_tea"];
        if (global.VN.State.getWeather(state) === "chuvoso" && state.seenScenes.indexOf("olga_rain_kitchen") === -1) {
          kPool.unshift("olga_rain_kitchen");
        }
        global.VN.Engine.startScene(pickNextScene(state, kPool));
        return;
      }

      case "olga_bathroom_scene": {
        var bCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!bCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = bCheck.reason;
          feedback = "Olga precisa de espaço agora.";
          break;
        }
        global.VN.Engine.startScene("olga_bathroom_care");
        return;
      }

      case "olga_bedroom_scene": {
        var rCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!rCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = rCheck.reason;
          feedback = "Olga precisa de espaço agora.";
          break;
        }
        if (state.olga.inCrisis) {
          global.VN.Engine.startScene("olga_crisis_splitting");
          return;
        }
        global.VN.Engine.startScene("olga_bedroom_intimate");
        return;
      }

      case "check_messages": {
        var weatherNow = global.VN.State.getWeather(state);
        state.ui.speaker = "Olga";
        if (state.olga.trust >= 35) {
          // Canal de mensagens no celular (Confiança 35+), com memória de presentes e clima
          if (global.VN.ShopAndGifts.hasGifted(state, "vela_sandalo")) {
            state.ui.text = "Mensagem no celular: “Acendi a vela hoje enquanto relia um capítulo. A luz baixa ficou perfeita para o quarto. Obrigada, de novo.”";
          } else if (global.VN.ShopAndGifts.hasGifted(state, "livro_poesia")) {
            state.ui.text = "Mensagem no celular: “Terminei o terceiro poema daquela tradução que você trouxe. Quando aparecer aqui, eu falo o que achei. Vai gerar discussão.”";
          } else if (weatherNow === "chuvoso") {
            state.ui.text = "Mensagem no celular: “Chuva batendo na janela do 404. Dia bom para ficar dentro de casa ouvindo disco. Aproveite o seu também.”";
          } else {
            state.ui.text = "Mensagem no celular: “O corredor está silencioso hoje. Só passei para dizer que o chá estava bom. É bom ter com quem dividir essas coisas.”";
          }
        } else if (!global.VN.Knowledge.hasClue(state, "contexto_canal_escrito")) {
          state.ui.text = "Uma nota dobrada em papel pardo espera no capacho do 402: “Desculpa pela pressa da primeira conversa. Eu não sou boa com portas abertas, nem com música alta. Estamos quites com a tranquilidade do prédio. — O. (Apt. 404)”";
          var noteClue = global.VN.Knowledge.unlockClue(state, "contexto_canal_escrito");
          feedback = noteClue ? "Nova anotação no Diário!" : "Bilhete guardado.";
        } else if (state.olga.lockedDays > 0) {
          state.ui.text = "Outra nota curta no capacho: “Preciso de alguns dias com a porta fechada. Não é sobre você. Não deixe a comida passar.”";
          feedback = "Bilhete lido.";
        } else if (state.olga.daysIgnored >= 2) {
          state.ui.text = "Uma nota preocupada no capacho: “Você costuma digitar até tarde. O silêncio do seu lado ficou longo. Está tudo bem?”";
          feedback = "Bilhete lido.";
        } else if (weatherNow === "chuvoso") {
          state.ui.text = "Uma nota rabiscada depressa: “Dias de chuva ficam melhores com música instrumental. Está tocando fraco aqui do lado; espero que não incomode.”";
          feedback = "Bilhete lido.";
        } else {
          state.ui.speaker = "Narrador";
          state.ui.text = "O capacho do 402 está limpo hoje. Nenhum bilhete sob a porta.";
          feedback = "Nada de novo hoje.";
        }
        break;
      }

      case "send_late_notice": {
        if (state.meta.periodIndex === 2) {
          state.ui.speaker = "Narrador";
          state.ui.text = "A noite já começou; um aviso agora não alcançaria ela a tempo de mudar qualquer expectativa.";
          feedback = "Tarde demais para avisar hoje.";
          break;
        }
        if (state.olga.trust < 35) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Você ainda não tem o número de Olga. Um bilhete avisando de última hora poderia soar invasivo; com Confiança 35+ o canal de mensagens abre.";
          feedback = "Requer Confiança 35+.";
          break;
        }
        if (state.olga.contactedToday) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Vocês já se falaram hoje; um aviso extra sobre a noite seria redundante.";
          feedback = "Contato já feito hoje.";
          break;
        }
        state.flags.lateWorkNotice = true;
        state.ui.speaker = "Olga";
        state.ui.text = "Você envia uma mensagem curta avisando do turno estendido. A resposta chega em segundos: “Ok. Não precisa se justificar. Eu vou estar acordada de qualquer jeito, com chá e um disco velho.”";
        feedback = "Aviso enviado (o silêncio de hoje não contará como afastamento).";
        break;
      }

      case "observe_bookshelf": {
        var shelfCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!shelfCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = shelfCheck.reason;
          feedback = "Melhor não tocar em nada agora.";
          break;
        }
        state.ui.speaker = "Narrador";
        state.ui.text = "A estante da sala do 404 guarda edições de sebo, poesia simbolista e resenhas recortadas com anotações à margem. Olga cataloga cada livro em fichas curtas, escritas à mão.";
        var shelfClue = global.VN.Knowledge.unlockClue(state, "like_poesia");
        feedback = shelfClue ? "Nova anotação no Diário!" : "Você já anotou esse detalhe.";
        break;
      }

      case "observe_mugs": {
        var mugCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!mugCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = mugCheck.reason;
          feedback = "Melhor não tocar em nada agora.";
          break;
        }
        state.ui.speaker = "Narrador";
        state.ui.text = "Duas canecas escuras vivem no escorredor da cozinha do 404, mesmo quando você não está por perto. O ritual do chá parece ter lugar marcado na rotina dela.";
        var mugClue = global.VN.Knowledge.unlockClue(state, "like_cha_habitual");
        feedback = mugClue ? "Nova anotação no Diário!" : "Você já anotou esse detalhe.";
        break;
      }

      case "observe_bottles": {
        var bottleCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!bottleCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = bottleCheck.reason;
          feedback = "Melhor não tocar em nada agora.";
          break;
        }
        state.ui.speaker = "Narrador";
        state.ui.text = "Os frascos junto à pia do banheiro contam em silêncio: lavanda, alecrim e um óleo calmante quase pela metade. Alguém aqui luta contra as madrugadas em claro.";
        var bottleClue = global.VN.Knowledge.unlockClue(state, "like_insonia_cuidado");
        feedback = bottleClue ? "Nova anotação no Diário!" : "Você já anotou esse detalhe.";
        break;
      }

      case "observe_notebooks": {
        var notebookCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!notebookCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = notebookCheck.reason;
          feedback = "Melhor não tocar em nada agora.";
          break;
        }
        state.ui.speaker = "Narrador";
        state.ui.text = "Na escrivaninha do quarto, entre fichamentos, um caderno menor permanece entreaberto: rascunhos de versos próprios, versos curtos e riscados, com um único poema concluído na última página.";
        var notebookClue = global.VN.Knowledge.unlockClue(state, "like_esbocos_poesia");
        feedback = notebookClue ? "Nova anotação no Diário!" : "Você já anotou esse detalhe.";
        break;
      }

      case "olga_study_help": {
        var studyCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!studyCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = studyCheck.reason;
          feedback = "Olga precisa de espaço agora.";
          break;
        }
        if (state.olga.inCrisis) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Olga está em retração emocional hoje; estudar junto não é o tipo de companhia de que ela precisa agora.";
          state.ui.feedback = "Olga está em crise.";
          return;
        }
        if (state.meta.day < 15 || state.meta.day > 21) {
          state.ui.speaker = "Narrador";
          state.ui.text = "O semestre dela está em uma fase calma agora; o marco de entregas dos professores chega na terceira semana do mês (dias 15 a 21).";
          state.ui.feedback = "Fora da semana de entregas.";
          return;
        }
        if (state.flags.studySupportDone) {
          state.ui.speaker = "Narrador";
          state.ui.text = "O material segue organizado desde a sua ajuda: o trabalho foi entregue no prazo e ela comentou, animada, o retorno da professora.";
          state.ui.feedback = "Marco da semana 3 já concluído.";
          return;
        }
        global.VN.Engine.startScene("olga_study_support");
        return;
      }

      case "cook_together": {
        var cookCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
        if (!cookCheck.allowed) {
          state.ui.speaker = "Narrador";
          state.ui.text = cookCheck.reason;
          feedback = "Olga precisa de espaço agora.";
          break;
        }
        if (state.olga.inCrisis) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Cozinhar em companhia requer ela aberta; na retração de hoje, melhor esperar a crise passar.";
          state.ui.feedback = "Olga está em crise.";
          return;
        }
        var kitId = global.VN.ShopAndGifts.findInventoryItem(state, ["ingredientes_massa", "ingredientes_sopa"]);
        if (!kitId) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Cozinhar juntos precisa de ingredientes: passe no Supermercado e escolha um kit de cozinha (massa ao pomodoro ou sopa de legumes) antes de propor a refeição.";
          state.ui.feedback = "Requer kit de cozinha no Inventário.";
          return;
        }
        global.VN.ShopAndGifts.removeFromInventory(state, kitId);
        global.VN.Engine.startScene("olga_cooking_together");
        return;
      }

      case "meet_rooftop":
        if (state.meta.periodIndex !== 2) {
          state.ui.speaker = "Narrador";
          state.ui.text = "O sol está forte e há moradores estendendo roupas perto do acesso. Olga prefere subir ao telhado à noite, quando o prédio silencia.";
          state.ui.feedback = "Tente convidar Olga no turno da Noite.";
          return;
        }
        if (state.olga.inCrisis) {
          state.ui.speaker = "Narrador";
          state.ui.text = "Olga está em retração emocional hoje; melhor conversar com calma na porta do 404 antes de convidá-la para sair.";
          state.ui.feedback = "Olga está em crise.";
          return;
        }
        var rooftopPool = ["rooftop_olga_evening", "rooftop_olga_deep"];
        if (global.VN.State.getWeather(state) === "chuvoso" && state.seenScenes.indexOf("rooftop_rain_covered") === -1) {
          rooftopPool.unshift("rooftop_rain_covered");
        }
        global.VN.Engine.startScene(pickNextScene(state, rooftopPool));
        return;

      case "accompany_therapy":
        if (global.VN.State.isWeekend(state)) {
          state.ui.speaker = "Narrador";
          state.ui.text = "A clínica não atende no fim de semana; os acompanhamentos ficam para os dias úteis.";
          state.ui.feedback = "Clínica fechada no fim de semana.";
          return;
        }
        if (state.meta.periodIndex === 2) {
          state.ui.speaker = "Narrador";
          state.ui.text = "A clínica já encerrou o expediente noturno. Acompanhamentos acontecem pela Manhã ou à Tarde.";
          state.ui.feedback = "Clínica fechada à noite.";
          return;
        }
        global.VN.Engine.startScene("therapy_first_visit");
        return;

      case "check_hallway":
        state.ui.speaker = "Narrador";
        state.ui.text = "Há um pacote pequeno de sebo de livros encostado no batente da porta 404 e um leve aroma de chá de camomila escapando pela fresta.";
        var unlockedTea = global.VN.Knowledge.unlockClue(state, "like_camomila");
        var unlockedBook = global.VN.Knowledge.unlockClue(state, "like_poesia");
        feedback = (unlockedTea || unlockedBook) ? "Novas pistas adicionadas ao Diário!" : "Corredor tranquilo.";
        break;

      case "do_laundry":
        state.player.energy = clamp(state.player.energy - 10, 0, state.player.maxEnergy);
        if (state.meta.periodIndex === 2 && state.olga.lockedDays === 0) {
          state.olga.visible = true;
          state.olga.contactedToday = true;
          state.flags.metAtHallway = true;
          state.olga.expression = "neutral";
          var notes = global.VN.OlgaPsychology.applyEffects(state, { trust: 4, affection: 2, stability: 2 });
          state.ui.speaker = "Olga";
          state.ui.text = "Ela está sentada no banco de concreto esperando a centrífuga terminar, com fones grandes nos ouvidos. Quando nota você, abaixa um lado do fone: “Aqui embaixo é melhor à noite. Ninguém puxa assunto à força.”";
          var unlockedCrowd = global.VN.Knowledge.unlockClue(state, "dislike_multidoes");
          feedback = "Encontro noturno na lavanderia (" + notes.join(", ") + ")" + (unlockedCrowd ? " • Nova anotação no Diário!" : "");
        } else {
          state.ui.speaker = "Narrador";
          state.ui.text = "Você coloca suas roupas na máquina e aproveita o intervalo para organizar a mente. A lavanderia está vazia neste horário.";
          feedback = "-10 Energia";
        }
        break;

      case "breathe_rooftop":
        state.player.energy = clamp(state.player.energy + 15, 0, state.player.maxEnergy);
        state.ui.speaker = "Narrador";
        state.ui.text = "O vento frio do terraço alivia a tensão nos ombros enquanto as luzes dos prédios vizinhos acendem uma a uma.";
        feedback = "+15 Energia";
        break;

      default:
        state.ui.speaker = "Narrador";
        state.ui.text = "Você passa o turno em silêncio, observando o ritmo calmo do lugar.";
        feedback = "Turno concluído.";
        break;
    }

    // Ações gratuitas (bilhetes, observações, avisos) não consomem turno
    if (isFree) {
      state.ui.feedback = feedback;
      return;
    }

    var turnResult = advanceTurn(state);
    if (turnResult.triggeredEnding) return;
    if (turnResult.notices.length > 0) {
      feedback = (feedback ? feedback + " • " : "") + turnResult.notices.join(" ");
    }
    state.ui.feedback = feedback;
  }

  function travelTo(locationId) {
    var state = global.VN.State.data;
    if (global.VN.Engine.isSceneActive(state) || state.meta.gameOver) return;

    var loc = global.VN.Locations[locationId];
    if (!loc) return;

    if (!global.VN.isLocationUnlocked(state, loc)) {
      state.ui.feedback = "Local bloqueado" + (loc.unlockHint ? " (" + loc.unlockHint + ")." : " na rotina atual com Olga.");
      return;
    }

    state.meta.currentLocation = locationId;
    state.olga.visible = false;
    state.ui.speaker = "Narrador";
    state.ui.text = loc.atmosphere[state.meta.periodIndex] || "";
    state.ui.feedback = "Você foi para: " + loc.shortName + ".";
  }

  global.VN.TimeAndAction = {
    advanceTurn: advanceTurn,
    performAction: performAction,
    travelTo: travelTo
  };
})(window);
