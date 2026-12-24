(function (global) {
  "use strict";

  var EXPRESSION_LABELS = {
    neutral: "[Olhar atento]",
    guarded: "[Postura cautelosa]",
    vulnerable: "[Voz baixa / vulnerável]",
    slight_smile: "[Sorriso breve]",
    overwhelmed: "[Sobrecarregada]"
  };

  var currentShopContext = { id: null, name: "" };

  var loadedBgCache = {};
  var loadedSpriteCache = {};

  function applyStageBackground(stageEl, loc, periodClass) {
    stageEl.className = "scene-stage " + loc.bgClass + " " + periodClass;
    stageEl.style.backgroundImage = "";

    if (!loc.bgImage) return;
    if (loadedBgCache[loc.bgImage] === true) {
      stageEl.style.backgroundImage = "url('" + loc.bgImage + "')";
      stageEl.classList.add("has-bg-image");
      return;
    }
    if (loadedBgCache[loc.bgImage] === false) return;

    var img = new Image();
    img.onload = function () {
      loadedBgCache[loc.bgImage] = true;
      stageEl.style.backgroundImage = "url('" + loc.bgImage + "')";
      stageEl.classList.add("has-bg-image");
    };
    img.onerror = function () {
      loadedBgCache[loc.bgImage] = false;
    };
    img.src = loc.bgImage;
  }

  function applyOlgaSprite(silhouetteEl, expression) {
    var spriteImg = document.getElementById("olga-sprite-img");
    var path = "assets/olga/" + (expression || "guarded") + ".png";

    if (loadedSpriteCache[path] === true) {
      spriteImg.src = path;
      spriteImg.classList.remove("hidden");
      silhouetteEl.classList.add("has-sprite");
      return;
    }
    if (loadedSpriteCache[path] === false) {
      spriteImg.classList.add("hidden");
      silhouetteEl.classList.remove("has-sprite");
      return;
    }

    var probe = new Image();
    probe.onload = function () {
      loadedSpriteCache[path] = true;
      spriteImg.src = path;
      spriteImg.classList.remove("hidden");
      silhouetteEl.classList.add("has-sprite");
    };
    probe.onerror = function () {
      loadedSpriteCache[path] = false;
      spriteImg.classList.add("hidden");
      silhouetteEl.classList.remove("has-sprite");
    };
    probe.src = path;
  }


  function renderJournal(state) {
    function fillList(elId, clues, emptyText) {
      var ul = document.getElementById(elId);
      ul.innerHTML = "";
      if (!clues.length) {
        var liEmpty = document.createElement("li");
        liEmpty.className = "empty-note";
        liEmpty.textContent = emptyText;
        ul.appendChild(liEmpty);
        return;
      }
      clues.forEach(function (clue) {
        var li = document.createElement("li");
        li.innerHTML = "<strong>" + clue.title + "</strong><span class='clue-note'>" + clue.note + "</span>";
        ul.appendChild(li);
      });
    }

    fillList("journal-likes", global.VN.Knowledge.getCluesByCategory(state, "likes"), "Nenhuma preferência confirmada ainda.");
    fillList("journal-dislikes", global.VN.Knowledge.getCluesByCategory(state, "dislikes"), "Nenhum incômodo registrado ainda.");
    fillList("journal-triggers", global.VN.Knowledge.getCluesByCategory(state, "triggers"), "Nenhum gatilho mapeado ainda.");
  }

  function renderShopModal(shopId, shopName, statusMsg) {
    var state = global.VN.State.data;
    document.getElementById("shop-title").textContent = shopName;
    document.getElementById("shop-balance").textContent = global.VN.State.formatMoney(state.player.money);
    document.getElementById("shop-status-msg").textContent = statusMsg || "";

    var list = document.getElementById("shop-items-list");
    list.innerHTML = "";

    var shopItems = global.VN.ShopAndGifts.getShopItems(shopId);
    shopItems.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "item-card";

      var canAfford = state.player.money >= item.price;
      card.innerHTML =
        "<div class='item-info'>" +
          "<div class='item-title-row'>" +
            "<span class='item-name'>" + item.name + "</span>" +
            "<span class='item-tag'>" + item.tag + "</span>" +
          "</div>" +
          "<p class='item-desc'>" + item.description + "</p>" +
        "</div>" +
        "<div class='item-actions'>" +
          "<span class='item-price'>" + global.VN.State.formatMoney(item.price) + "</span>" +
          "<button type='button' class='btn btn-primary btn-buy' " + (canAfford ? "" : "disabled") + ">Comprar</button>" +
        "</div>";

      card.querySelector(".btn-buy").addEventListener("click", function () {
        var result = global.VN.ShopAndGifts.buyItem(item.id);
        render();
        renderShopModal(shopId, shopName, result.message);
      });

      list.appendChild(card);
    });
  }

  function renderInventoryModal() {
    var state = global.VN.State.data;
    var items = global.VN.Items;
    var container = document.getElementById("inventory-list");
    container.innerHTML = "";

    if (!state.player.inventory.length) {
      container.innerHTML = "<div class='empty-state-box'>Seu inventário está vazio. Visite o Supermercado, a Farmácia ou a Cafeteria.</div>";
      return;
    }

    state.player.inventory.forEach(function (entry) {
      var item = items[entry.id];
      if (!item) return;

      var card = document.createElement("div");
      card.className = "item-card";

      var actionHtml = item.type === "consumable"
        ? "<button type='button' class='btn btn-primary btn-use-item'>Usar (+" + (item.energyRestore || 0) + " Energia)</button>"
        : "<span class='item-tag'>Ofereça a Olga no Corredor ou Apt. 404</span>";

      card.innerHTML =
        "<div class='item-info'>" +
          "<div class='item-title-row'>" +
            "<span class='item-name'>" + item.name + " (x" + entry.qty + ")</span>" +
            "<span class='item-tag'>" + item.tag + "</span>" +
          "</div>" +
          "<p class='item-desc'>" + item.description + "</p>" +
        "</div>" +
        "<div class='item-actions'>" + actionHtml + "</div>";

      var useBtn = card.querySelector(".btn-use-item");
      if (useBtn) {
        useBtn.addEventListener("click", function () {
          global.VN.ShopAndGifts.useConsumable(item.id);
          render();
          renderInventoryModal();
        });
      }

      container.appendChild(card);
    });
  }

  function renderGiftModal() {
    var state = global.VN.State.data;
    var items = global.VN.Items;
    var container = document.getElementById("gift-items-list");
    var hint = document.getElementById("gift-context-hint");
    container.innerHTML = "";

    hint.textContent = "Estado aparente de Olga: " + global.VN.OlgaPsychology.getMoodLabel(state.olga) +
      (state.olga.giftedToday ? " • Você já entregou um presente hoje." : " • Escolhas inadequadas ao momento geram repercussões.");

    var giftables = global.VN.ShopAndGifts.getGiftableEntries(state);
    if (!giftables.length) {
      container.innerHTML = "<div class='empty-state-box'>Você não possui presentes no Inventário. Compre itens no Supermercado, Farmácia ou Cafeteria.</div>";
      return;
    }

    giftables.forEach(function (entry) {
      var item = items[entry.id];
      var card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML =
        "<div class='item-info'>" +
          "<div class='item-title-row'>" +
            "<span class='item-name'>" + item.name + " (x" + entry.qty + ")</span>" +
            "<span class='item-tag'>" + item.tag + "</span>" +
          "</div>" +
          "<p class='item-desc'>" + item.description + "</p>" +
        "</div>" +
        "<div class='item-actions'>" +
          "<button type='button' class='btn btn-primary btn-give-item' " + (state.olga.giftedToday ? "disabled" : "") + ">Oferecer</button>" +
        "</div>";

      card.querySelector(".btn-give-item").addEventListener("click", function () {
        document.getElementById("modal-gift").classList.add("hidden");
        global.VN.ShopAndGifts.giveGift(item.id);
        render();
      });

      container.appendChild(card);
    });
  }


  function createDomElement(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function renderSavesModal(statusMsg) {
    var msgEl = document.getElementById("saves-status-msg");
    msgEl.textContent = statusMsg || "";

    var container = document.getElementById("saves-slots-list");
    container.innerHTML = "";

    var slots = global.VN.SaveSystem.listAllSlots();
    slots.forEach(function (slot) {
      var card = createDomElement("div", "item-card");
      var info = createDomElement("div", "item-info");
      var isAuto = slot.id === "autosave";

      if (slot.data && slot.data.summary) {
        // Campos derivados do payload salvo entram por textContent (dados de backup não viram HTML)
        var s = slot.data.summary;
        var titleRow = createDomElement("div", "item-title-row");
        titleRow.appendChild(createDomElement("span", "item-name", slot.label));
        titleRow.appendChild(createDomElement("span", "item-tag", "Dia " + s.day + " • " + s.periodName));
        info.appendChild(titleRow);
        info.appendChild(createDomElement("p", "item-desc", s.locationName + (s.endingTitle ? " • " + s.endingTitle : " • " + s.olgaZone)));
        info.appendChild(createDomElement("span", "save-slot-meta", "Salvo em " + global.VN.SaveSystem.formatTimestamp(slot.data.timestamp)));
      } else {
        var emptyRow = createDomElement("div", "item-title-row");
        emptyRow.appendChild(createDomElement("span", "item-name", slot.label));
        info.appendChild(emptyRow);
        info.appendChild(createDomElement("p", "item-desc", "Slot vazio"));
      }
      card.appendChild(info);

      var actions = createDomElement("div", "item-actions");
      if (!isAuto) {
        var saveBtn = createDomElement("button", "btn btn-primary btn-slot-save", "Salvar");
        saveBtn.type = "button";
        saveBtn.addEventListener("click", function () {
          var res = global.VN.SaveSystem.saveToSlot(slot.id);
          renderSavesModal(res.message);
        });
        actions.appendChild(saveBtn);
      }
      var loadBtn = createDomElement("button", "btn btn-ghost btn-slot-load", "Carregar");
      loadBtn.type = "button";
      loadBtn.disabled = !slot.data;
      loadBtn.addEventListener("click", function () {
        var res = global.VN.SaveSystem.loadFromSlot(slot.id);
        if (res.ok) {
          document.getElementById("modal-saves").classList.add("hidden");
          render();
        } else {
          renderSavesModal(res.message);
        }
      });
      actions.appendChild(loadBtn);
      if (slot.data && !isAuto) {
        var delBtn = createDomElement("button", "btn btn-ghost btn-slot-del", "Apagar");
        delBtn.type = "button";
        delBtn.addEventListener("click", function () {
          var res = global.VN.SaveSystem.deleteSlot(slot.id);
          renderSavesModal(res.message);
        });
        actions.appendChild(delBtn);
      }
      card.appendChild(actions);

      container.appendChild(card);
    });
  }

  function openShop(shopId, shopName) {
    currentShopContext = { id: shopId, name: shopName };
    global.VN.ShopAndGifts.startShopSession();
    renderShopModal(shopId, shopName, "");
    document.getElementById("modal-shop").classList.remove("hidden");
  }

  function openGiftModal() {
    renderGiftModal();
    document.getElementById("modal-gift").classList.remove("hidden");
  }

  function closeModal(modalId) {
    document.getElementById(modalId).classList.add("hidden");
    if (modalId === "modal-shop" && currentShopContext.id) {
      global.VN.ShopAndGifts.finishShopSession(currentShopContext.name);
      currentShopContext = { id: null, name: "" };
      render();
    }
  }

  function renderSceneChoices(state) {
    var choicesContainer = document.getElementById("action-choices");
    choicesContainer.innerHTML = "";

    if (state.meta.gameOver && !global.VN.Engine.isSceneActive(state)) {
      var summary = document.createElement("div");
      summary.className = "ending-summary-box";
      summary.innerHTML =
        "<div><strong>" + (state.meta.endingTitle || "Fim da História") + "</strong> — Confiança: " +
        state.olga.trust + " | Afeição: " + state.olga.affection + " | Pistas no Diário: " + state.discoveredClues.length + "</div>" +
        "<button type='button' class='btn btn-primary btn-restart-ending'>Jogar Novamente</button>";
      summary.querySelector(".btn-restart-ending").addEventListener("click", function () {
        global.VN.State.reset();
        render();
      });
      choicesContainer.appendChild(summary);
      return;
    }

    if (!global.VN.Engine.isSceneActive(state)) return;

    var choices = global.VN.Engine.getAvailableChoices(state);
    if (choices.length > 0) {
      choices.forEach(function (entry) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-choice";
        btn.textContent = entry.choice.text;
        btn.addEventListener("click", function () {
          global.VN.Engine.selectChoice(entry.index, { openGift: openGiftModal });
          render();
        });
        choicesContainer.appendChild(btn);
      });
    } else {
      var contBtn = document.createElement("button");
      contBtn.type = "button";
      contBtn.className = "btn btn-continue";
      var scene = global.VN.Engine.getActiveScene(state);
      var step = scene && scene.steps[state.meta.activeStepIndex];
      if (step && step.endGame) {
        contBtn.textContent = "Concluir História";
      } else if (step && step.endTurn) {
        contBtn.textContent = "Encerrar conversa";
      } else {
        contBtn.textContent = "Continuar";
      }
      contBtn.addEventListener("click", function () {
        global.VN.Engine.advanceStep();
        render();
      });
      choicesContainer.appendChild(contBtn);
    }
  }

  function render() {
    var state = global.VN.State.data;
    var constants = global.VN.Constants;
    var locations = global.VN.Locations;
    var currentLoc = locations[state.meta.currentLocation];
    var inScene = global.VN.Engine.isSceneActive(state);
    var activeScene = global.VN.Engine.getActiveScene(state);
    var isEndingScene = Boolean((activeScene && activeScene.isEnding) || state.meta.gameOver);

    // HUD
    var hudParts = ["Dia " + state.meta.day + " / " + state.meta.maxDays];
    var weekdayLabel = global.VN.State.getWeekdayLabel(state);
    if (weekdayLabel) hudParts.push(weekdayLabel);
    hudParts.push(constants.PERIOD_NAMES[state.meta.periodIndex]);
    hudParts.push(global.VN.State.getWeatherLabel(state));
    document.getElementById("hud-day-period").textContent = hudParts.join(" • ");
    document.getElementById("hud-location").textContent = currentLoc.name;
    document.getElementById("hud-money").textContent = global.VN.State.formatMoney(state.player.money);
    document.getElementById("hud-energy-bar").style.width = state.player.energy + "%";
    document.getElementById("hud-energy-text").textContent = state.player.energy + "/" + state.player.maxEnergy;
    document.getElementById("hud-food").textContent = state.player.pantryFood + (state.player.pantryFood === 1 ? " dia" : " dias");
    document.getElementById("btn-inventory").textContent = "Inventário (" + global.VN.ShopAndGifts.getTotalInventoryCount(state) + ")";
    document.getElementById("btn-journal").textContent = "Diário (" + state.discoveredClues.length + ")";

    // Palco
    var stage = document.getElementById("scene-stage");
    applyStageBackground(stage, currentLoc, constants.PERIOD_CLASSES[state.meta.periodIndex]);
    document.getElementById("stage-location-label").textContent = currentLoc.name.toUpperCase();
    document.getElementById("stage-atmosphere-note").textContent = currentLoc.atmosphere[state.meta.periodIndex] || "";

    // Silhueta de Olga
    var silhouette = document.getElementById("olga-silhouette");
    if (state.olga.visible) {
      silhouette.classList.remove("hidden");
      silhouette.setAttribute("data-expression", state.olga.expression);
      applyOlgaSprite(silhouette, state.olga.expression);
      document.getElementById("olga-expression-tag").textContent =
        EXPRESSION_LABELS[state.olga.expression] || "[Em silêncio]";
    } else {
      silhouette.classList.add("hidden");
    }

    // Caixa de Diálogo
    var dialogueBox = document.getElementById("dialogue-box");
    dialogueBox.className = "dialogue-box" +
      (inScene ? " in-scene" : "") +
      (state.olga.inCrisis && inScene && !isEndingScene ? " in-crisis-tone" : "") +
      (isEndingScene ? " in-ending-tone" : "");
    document.getElementById("speaker-name").textContent = state.ui.speaker;
    document.getElementById("dialogue-text").textContent = state.ui.text;
    document.getElementById("turn-feedback").textContent = state.ui.feedback;
    renderSceneChoices(state);

    var lockHint = document.getElementById("scene-lock-hint");
    if (inScene) {
      lockHint.classList.remove("hidden");
    } else {
      lockHint.classList.add("hidden");
    }

    // Painel de Ações do Local
    var actionsContainer = document.getElementById("location-actions");
    actionsContainer.innerHTML = "";
    currentLoc.actions.forEach(function (act) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-action";
      btn.disabled = state.meta.gameOver || inScene;
      btn.innerHTML = "<span>" + act.label + "</span><span class='action-cost'>" + act.costLabel + "</span>";
      btn.addEventListener("click", function () {
        global.VN.TimeAndAction.performAction(act.id, {
          openShop: openShop,
          openGift: openGiftModal
        });
        render();
      });
      actionsContainer.appendChild(btn);
    });

    // Navegação de Locais
    var navContainer = document.getElementById("location-nav");
    navContainer.innerHTML = "";
    Object.keys(locations).forEach(function (locId) {
      var loc = locations[locId];
      var isLocked = !global.VN.isLocationUnlocked(state, loc);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-nav" + (locId === state.meta.currentLocation ? " active" : "") + (isLocked ? " locked" : "");
      btn.disabled = isLocked || state.meta.gameOver || inScene;
      btn.innerHTML = "<span>" + loc.shortName + "</span><span>" + (isLocked ? "Bloqueado" : "") + "</span>";
      btn.addEventListener("click", function () {
        global.VN.TimeAndAction.travelTo(locId);
        render();
      });
      navContainer.appendChild(btn);
    });

    // Percepção sobre Olga
    document.getElementById("olga-zone-label").textContent =
      constants.COMFORT_ZONE_LABELS[state.olga.comfortZoneStep] || "Corredor / Porta";
    document.getElementById("olga-mood-label").textContent = global.VN.OlgaPsychology.getMoodLabel(state.olga);
    document.getElementById("olga-stability-label").textContent = global.VN.OlgaPsychology.getStabilityLabel(state.olga);
    document.getElementById("olga-ignored-label").textContent = String(state.olga.daysIgnored);

    var promiseBanner = document.getElementById("olga-promise-banner");
    if (state.flags.promisedToReturnTonight) {
      promiseBanner.classList.remove("hidden");
    } else {
      promiseBanner.classList.add("hidden");
    }

    renderJournal(state);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("btn-journal").addEventListener("click", function () {
      document.getElementById("modal-journal").classList.remove("hidden");
    });

    document.getElementById("btn-inventory").addEventListener("click", function () {
      renderInventoryModal();
      document.getElementById("modal-inventory").classList.remove("hidden");
    });

    document.querySelectorAll(".btn-close-modal").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(btn.getAttribute("data-close"));
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
      backdrop.addEventListener("click", function (ev) {
        if (ev.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    // Atalhos de teclado: Esc fecha modais; Espaço/Enter avança diálogo; 1-4 seleciona escolhas
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        var openModal = document.querySelector(".modal-backdrop:not(.hidden)");
        if (openModal) {
          closeModal(openModal.id);
        }
        return;
      }

      // Ignora atalhos com modal aberto ou com foco em campo de texto/botão
      if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
      var tag = ev.target && ev.target.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT" || tag === "BUTTON") return;

      var state = global.VN.State.data;
      if (state.meta.gameOver || !global.VN.Engine.isSceneActive(state)) return;

      var choices = global.VN.Engine.getAvailableChoices(state);
      if (choices.length > 0) {
        var num = parseInt(ev.key, 10);
        if (num >= 1 && num <= choices.length) {
          ev.preventDefault();
          global.VN.Engine.selectChoice(num - 1, { openGift: openGiftModal });
          render();
        }
        return;
      }

      if (ev.key === " " || ev.key === "Enter") {
        ev.preventDefault();
        global.VN.Engine.advanceStep();
        render();
      }
    });


    document.getElementById("btn-saves").addEventListener("click", function () {
      document.getElementById("backup-code-input").value = "";
      renderSavesModal("");
      document.getElementById("modal-saves").classList.remove("hidden");
    });

    document.getElementById("btn-export-save").addEventListener("click", function () {
      var code = global.VN.SaveSystem.exportCurrentState();
      var ta = document.getElementById("backup-code-input");
      ta.value = code;
      ta.select();
      renderSavesModal("Código de backup gerado. Copie e guarde em um arquivo de texto.");
    });

    document.getElementById("btn-import-save").addEventListener("click", function () {
      var code = document.getElementById("backup-code-input").value;
      var res = global.VN.SaveSystem.importStateFromCode(code);
      if (res.ok) {
        document.getElementById("modal-saves").classList.add("hidden");
        render();
      } else {
        renderSavesModal(res.message);
      }
    });

    document.getElementById("btn-reset").addEventListener("click", function () {
      if (!confirm("Reiniciar a história do zero? O progresso atual não salvo será perdido (o Auto-Save e os slots salvos continuam disponíveis).")) {
        return;
      }
      global.VN.State.reset();
      render();
    });

    render();
  });
})(window);
