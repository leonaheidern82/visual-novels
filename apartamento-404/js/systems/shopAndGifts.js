(function (global) {
  "use strict";

  global.VN = global.VN || {};

  var activeShopPurchases = 0;

  function getShopItems(shopId) {
    var items = global.VN.Items;
    return Object.keys(items)
      .map(function (id) { return items[id]; })
      .filter(function (item) { return item.shop === shopId; });
  }

  function addToInventory(state, itemId) {
    for (var i = 0; i < state.player.inventory.length; i++) {
      if (state.player.inventory[i].id === itemId) {
        state.player.inventory[i].qty += 1;
        return;
      }
    }
    state.player.inventory.push({ id: itemId, qty: 1 });
  }

  function removeFromInventory(state, itemId) {
    for (var i = 0; i < state.player.inventory.length; i++) {
      if (state.player.inventory[i].id === itemId) {
        state.player.inventory[i].qty -= 1;
        if (state.player.inventory[i].qty <= 0) {
          state.player.inventory.splice(i, 1);
        }
        return true;
      }
    }
    return false;
  }

  function getTotalInventoryCount(state) {
    return state.player.inventory.reduce(function (acc, entry) {
      return acc + entry.qty;
    }, 0);
  }

  function getGiftableEntries(state) {
    var items = global.VN.Items;
    return state.player.inventory.filter(function (entry) {
      return items[entry.id] && items[entry.id].type === "gift";
    });
  }

  // Memória de diálogo: verifica se um item já foi entregue a Olga alguma vez
  function hasGifted(state, itemId) {
    for (var i = 0; i < state.olga.giftHistory.length; i++) {
      if (state.olga.giftHistory[i].itemId === itemId) return true;
    }
    return false;
  }

  // Devolve o primeiro id de item presente no inventário entre os candidatos
  function findInventoryItem(state, itemIds) {
    for (var i = 0; i < itemIds.length; i++) {
      for (var j = 0; j < state.player.inventory.length; j++) {
        if (state.player.inventory[j].id === itemIds[i] && state.player.inventory[j].qty > 0) {
          return itemIds[i];
        }
      }
    }
    return null;
  }

  function buyItem(itemId) {
    var state = global.VN.State.data;
    var item = global.VN.Items[itemId];
    if (!item || state.meta.gameOver) return { ok: false, message: "Item inválido." };

    if (state.player.money < item.price) {
      return { ok: false, message: "Saldo insuficiente para comprar " + item.name + "." };
    }

    state.player.money -= item.price;
    activeShopPurchases += 1;

    if (item.type === "pantry") {
      state.player.pantryFood += item.pantryDays;
      return { ok: true, message: "Comprado! +" + item.pantryDays + " dias adicionados à sua despensa." };
    }

    addToInventory(state, itemId);
    return { ok: true, message: item.name + " guardado no Inventário." };
  }

  function startShopSession() {
    activeShopPurchases = 0;
  }

  function finishShopSession(shopName) {
    var state = global.VN.State.data;
    if (activeShopPurchases > 0 && !state.meta.gameOver) {
      var count = activeShopPurchases;
      activeShopPurchases = 0;
      state.ui.speaker = "Narrador";
      state.ui.text = "Você conclui suas compras em " + shopName + " (" + count + (count === 1 ? " item" : " itens") + ") e retorna com as sacolas.";
      var turnResult = global.VN.TimeAndAction.advanceTurn(state);
      if (turnResult.triggeredEnding) return true;
      var msg = "Compras finalizadas (1 turno).";
      if (turnResult.notices.length > 0) {
        msg += " • " + turnResult.notices.join(" ");
      }
      state.ui.feedback = msg;
      return true;
    }
    activeShopPurchases = 0;
    return false;
  }

  function useConsumable(itemId) {
    var state = global.VN.State.data;
    var item = global.VN.Items[itemId];
    if (!item || item.type !== "consumable") return false;
    if (!removeFromInventory(state, itemId)) return false;

    state.player.energy = global.VN.State.clamp(
      state.player.energy + (item.energyRestore || 0),
      0,
      state.player.maxEnergy
    );
    state.ui.speaker = "Protagonista";
    state.ui.text = "Você toma o " + item.name.toLowerCase() + ". O cansaço físico cede um pouco e sua mente clareia.";
    state.ui.feedback = "+" + item.energyRestore + " Energia (sem gastar turno)";
    return true;
  }

  function evaluateContextualGift(state, itemId) {
    var olga = state.olga;
    var hasClue = global.VN.Knowledge.hasClue;
    var nextStreak = olga.lastGiftId === itemId ? olga.sameGiftStreak + 1 : 1;

    switch (itemId) {
      case "cha_camomila":
        if (nextStreak >= 3) {
          return {
            effects: { affection: -3, socialBattery: -10 },
            expression: "guarded",
            clues: ["like_camomila"],
            speaker: "Olga",
            text: "Ela olha para a caixa de chá repetida pela terceira vez seguida e suspira baixo. “Eu gosto de camomila, de verdade. Mas... você só me enxerga como alguém que precisa ser acalmada o tempo todo?”",
            summary: "Repetição excessiva"
          };
        }
        if (olga.inCrisis || olga.stability < 40) {
          return {
            effects: { trust: 8, affection: 4, stability: 14, socialBattery: -5 },
            expression: "vulnerable",
            clues: ["like_camomila"],
            speaker: "Olga",
            text: "Ela segura a caixa com as duas mãos, os ombros relaxando minimamente. “Você lembrou do cheiro do corredor... Obrigada por não tentar fazer discurso hoje. Um chá ajuda.”",
            summary: "Acolhimento certeiro"
          };
        }
        return {
          effects: { trust: 6, affection: 5, stability: 6, socialBattery: -5 },
          expression: "slight_smile",
          clues: ["like_camomila"],
          speaker: "Olga",
          text: "“Camomila com lavanda... meu estoque estava mesmo no fim. Você repara nas coisas sem ser invasivo. Obrigada.”",
          summary: "Presente bem recebido"
        };

      case "livro_poesia":
        if (olga.inCrisis) {
          return {
            effects: { trust: -10, affection: -4, stability: -6, socialBattery: -20, forceCrisis: true },
            expression: "overwhelmed",
            clues: ["trigger_presente_em_crise"],
            speaker: "Olga",
            text: "Ela recua meio passo sem pegar o livro. “Eu não consigo nem ler uma linha quando minha cabeça está assim. Parece que você só quer mudar de assunto para não lidar comigo desse jeito.”",
            summary: "Momento inadequado durante crise"
          };
        }
        if (olga.trust >= 25) {
          return {
            effects: { trust: 8, affection: 12, stability: 5, socialBattery: 5 },
            expression: "slight_smile",
            clues: ["like_poesia"],
            speaker: "Olga",
            text: "Os olhos dela percorrem a lombada gasta antes de encontrar os seus. “Essa tradução é difícil de achar até em sebo online... Você tem mais repertório do que eu imaginei. Depois me diz o que achou do terceiro poema.”",
            summary: "Conexão literária"
          };
        }
        return {
          effects: { trust: 4, affection: 6, stability: 2, socialBattery: -5 },
          expression: "neutral",
          clues: ["like_poesia"],
          speaker: "Olga",
          text: "“Poesia simbolista... gosto dessa edição. Só não precisava gastar dinheiro comigo sem a gente mal se conhecer. Mas obrigada.”",
          summary: "Bom gosto, ainda cautelosa"
        };

      case "oleo_essencial":
        if (olga.trust < 30 && !hasClue(state, "like_insonia_cuidado")) {
          return {
            effects: { trust: -15, affection: -6, stability: -10, socialBattery: -25, forceCrisis: true },
            expression: "overwhelmed",
            clues: ["trigger_invasao_precoce"],
            speaker: "Olga",
            text: "O rosto dela fecha imediatamente. “Óleo calmante? Você anda ouvindo atrás da minha porta ou me acha desequilibrada? Eu não pedi um enfermeiro.”",
            summary: "Soou invasivo cedo demais"
          };
        }
        return {
          effects: { trust: 12, affection: 8, stability: 15, socialBattery: 0 },
          expression: "vulnerable",
          clues: ["like_insonia_cuidado"],
          speaker: "Olga",
          text: "Ela abre o frasco devagar e respira o aroma de lavanda. “Ultimamente eu tenho passado das três da manhã olhando para o teto. É estranho... mas fico aliviada de você não tratar isso como frescura.”",
          summary: "Cuidado genuíno"
        };

      case "buque_rosas":
        return {
          effects: { trust: -6, affection: -12, stability: -8, socialBattery: -20 },
          expression: "guarded",
          clues: ["dislike_cliches_romanticos"],
          speaker: "Olga",
          text: "Ela encara o celofane brilhante com desconforto visível. “Rosas vermelhas de supermercado... Desculpa, mas isso parece cena de filme barato. Eu não gosto dessa pressão toda, me deixa sufocada.”",
          summary: "Desagradou profundamente"
        };

      case "bolo_amargo":
        if (olga.daysIgnored >= 2) {
          return {
            effects: { trust: -5, affection: -2, stability: -4, socialBattery: -10 },
            expression: "guarded",
            clues: ["trigger_sumir"],
            speaker: "Olga",
            text: "“Você some por dias e aparece com um pedaço de bolo?” A voz dela sai baixa, mais magoada do que irritada. “Não precisa tentar comprar clima bom com doce.”",
            summary: "Mágoa pelo afastamento"
          };
        }
        return {
          effects: { trust: 4, affection: 7, stability: 4, socialBattery: 8 },
          expression: "slight_smile",
          clues: ["like_chocolate_amargo"],
          speaker: "Olga",
          text: "“Cacau 70%... ainda bem que não trouxe nada enjoativo. Eu não almocei direito hoje, então isso veio em ótima hora.”",
          summary: "Agradou"
        };

      case "cafe_expresso_duplo":
        return {
          effects: { trust: -2, affection: -5, stability: -8, socialBattery: -10 },
          expression: "guarded",
          clues: ["dislike_cafe_forte"],
          speaker: "Olga",
          text: "Ela balança a cabeça de leve. “Expresso duplo me deixa com taquicardia e sem dormir por dois dias. Pode ficar para você, senão vai esfriar.”",
          summary: "Desagradou"
        };

      case "vela_sandalo":
        return {
          effects: { trust: 6, affection: 8, stability: 6, socialBattery: 5 },
          expression: "slight_smile",
          clues: ["like_velas_sandalo"],
          speaker: "Olga",
          text: "Ela passa o dedo pelo vidro fosco da vela. “Sândalo... combina com o meu quarto. A luz do teto me dá dor de cabeça, então eu realmente vou usar isso hoje à noite.”",
          summary: "Combinou com o estilo dela"
        };

      case "escalda_pes":
        if (olga.trust < 20) {
          return {
            effects: { trust: -4, affection: -2, socialBattery: -10 },
            expression: "guarded",
            clues: ["trigger_invasao_precoce"],
            speaker: "Olga",
            text: "“Sais de banho...? É gentil, eu acho, mas ainda é meio pessoal demais para vizinhos que mal conversam.”",
            summary: "Um pouco cedo para itens pessoais"
          };
        }
        return {
          effects: { trust: 6, affection: 5, stability: 8, socialBattery: 5 },
          expression: "neutral",
          clues: [],
          speaker: "Olga",
          text: "“Sem perfume doce artificial... obrigada. Ficar o dia inteiro na cadeira estudando destrói minhas costas e pernas.”",
          summary: "Bem recebido"
        };

      default:
        return {
          effects: { trust: 2, affection: 2, stability: 2 },
          expression: "neutral",
          clues: [],
          speaker: "Olga",
          text: "“Obrigada por lembrar de mim.”",
          summary: "Presente entregue."
        };
    }
  }

  function giveGift(itemId) {
    var state = global.VN.State.data;
    if (state.meta.gameOver) return false;

    if (state.olga.giftedToday) {
      state.ui.speaker = "Narrador";
      state.ui.text = "Você já entregou um presente hoje. Insistir com mais coisas no mesmo dia pode deixá-la desconfortável ou sobrecarregada.";
      state.ui.feedback = "Limite de 1 presente por dia.";
      return false;
    }

    var doorCheck = global.VN.OlgaPsychology.canInteractAtDoor(state);
    if (!doorCheck.allowed) {
      state.ui.speaker = "Narrador";
      state.ui.text = doorCheck.reason;
      state.ui.feedback = "Olga não atendeu.";
      return false;
    }

    if (!removeFromInventory(state, itemId)) return false;

    var res = evaluateContextualGift(state, itemId);
    var effectNotes = global.VN.OlgaPsychology.applyEffects(state, res.effects);

    if (state.olga.lastGiftId === itemId) {
      state.olga.sameGiftStreak += 1;
    } else {
      state.olga.lastGiftId = itemId;
      state.olga.sameGiftStreak = 1;
    }
    state.olga.giftHistory.push({ day: state.meta.day, itemId: itemId });
    state.olga.giftedToday = true;
    state.olga.contactedToday = true;
    state.flags.metAtHallway = true;

    if (state.meta.periodIndex === 2 && state.flags.promisedToReturnTonight) {
      state.flags.promisedToReturnTonight = false;
    }

    var unlockedNewClue = false;
    if (res.clues && res.clues.length) {
      res.clues.forEach(function (clueId) {
        if (global.VN.Knowledge.unlockClue(state, clueId)) {
          unlockedNewClue = true;
        }
      });
    }

    state.olga.visible = true;
    state.olga.expression = res.expression || "neutral";
    state.ui.speaker = res.speaker;
    state.ui.text = res.text;

    var turnResult = global.VN.TimeAndAction.advanceTurn(state);
    if (turnResult.triggeredEnding) return true;

    var parts = [res.summary];
    if (effectNotes.length) parts.push(effectNotes.join(", "));
    if (unlockedNewClue) parts.push("Nova anotação no Diário!");
    if (turnResult.notices.length) parts = parts.concat(turnResult.notices);
    state.ui.feedback = parts.join(" • ");
    return true;
  }

  global.VN.ShopAndGifts = {
    getShopItems: getShopItems,
    getTotalInventoryCount: getTotalInventoryCount,
    getGiftableEntries: getGiftableEntries,
    hasGifted: hasGifted,
    findInventoryItem: findInventoryItem,
    removeFromInventory: removeFromInventory,
    buyItem: buyItem,
    startShopSession: startShopSession,
    finishShopSession: finishShopSession,
    useConsumable: useConsumable,
    giveGift: giveGift
  };
})(window);
