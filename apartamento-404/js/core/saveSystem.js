(function (global) {
  "use strict";

  global.VN = global.VN || {};

  var STORAGE_PREFIX = "vn_apt404_save_";
  var MANUAL_SLOTS = ["slot_1", "slot_2", "slot_3", "slot_4", "slot_5", "slot_6"];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatTimestamp(isoString) {
    try {
      var d = new Date(isoString);
      return d.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return isoString;
    }
  }

  function buildPayload(slotId, state) {
    var constants = global.VN.Constants;
    var loc = global.VN.Locations[state.meta.currentLocation];
    return {
      version: 1,
      slotId: slotId,
      timestamp: new Date().toISOString(),
      summary: {
        day: state.meta.day,
        periodName: constants.PERIOD_NAMES[state.meta.periodIndex] || "Manhã",
        locationName: loc ? loc.shortName : state.meta.currentLocation,
        olgaZone: constants.COMFORT_ZONE_LABELS[state.olga.comfortZoneStep] || "Corredor / Porta",
        olgaTrust: state.olga.trust,
        endingTitle: state.meta.endingTitle || ""
      },
      state: deepClone(state)
    };
  }

  function saveToSlot(slotId) {
    try {
      var state = global.VN.State.data;
      var payload = buildPayload(slotId, state);
      global.localStorage.setItem(STORAGE_PREFIX + slotId, JSON.stringify(payload));
      return { ok: true, message: "Progresso salvo em " + (slotId === "autosave" ? "Auto-Save" : slotId.replace("slot_", "Slot ")) + "." };
    } catch (e) {
      return { ok: false, message: "Não foi possível salvar no navegador (localStorage indisponível)." };
    }
  }

  function readSlot(slotId) {
    try {
      var raw = global.localStorage.getItem(STORAGE_PREFIX + slotId);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function loadFromSlot(slotId) {
    var payload = readSlot(slotId);
    if (!payload || !payload.state) {
      return { ok: false, message: "Slot vazio ou corrompido." };
    }
    if (payload.version !== 1) {
      return { ok: false, message: "Save de versão incompatível (esperado: v1)." };
    }
    global.VN.State.data = deepClone(payload.state);
    global.VN.State.data.ui.feedback = "Jogo carregado (" + (slotId === "autosave" ? "Auto-Save" : slotId.replace("slot_", "Slot ")) + ").";
    return { ok: true, message: "Progresso carregado com sucesso." };
  }

  function deleteSlot(slotId) {
    try {
      global.localStorage.removeItem(STORAGE_PREFIX + slotId);
      return { ok: true, message: "Slot apagado." };
    } catch (e) {
      return { ok: false, message: "Erro ao apagar slot." };
    }
  }

  function autoSave() {
    return saveToSlot("autosave");
  }

  function listAllSlots() {
    var result = [{ id: "autosave", label: "Auto-Save", data: readSlot("autosave") }];
    MANUAL_SLOTS.forEach(function (id, idx) {
      result.push({
        id: id,
        label: "Slot " + (idx + 1),
        data: readSlot(id)
      });
    });
    return result;
  }

  function bytesToBase64(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function exportCurrentState() {
    var payload = buildPayload("export", global.VN.State.data);
    var jsonStr = JSON.stringify(payload);
    // Codificação Base64 segura para UTF-8 via TextEncoder (sem escape/unescape deprecated)
    return bytesToBase64(new TextEncoder().encode(jsonStr));
  }

  function importStateFromCode(code) {
    if (!code || !code.trim()) {
      return { ok: false, message: "Cole um código de backup válido antes de importar." };
    }
    try {
      var jsonStr = new TextDecoder().decode(base64ToBytes(code.trim()));
      var payload = JSON.parse(jsonStr);
      if (!payload || !payload.state || !payload.state.meta || !payload.state.olga) {
        return { ok: false, message: "Formato de backup inválido." };
      }
      if (payload.version !== 1) {
        return { ok: false, message: "Backup de versão incompatível (esperado: v1)." };
      }
      global.VN.State.data = deepClone(payload.state);
      global.VN.State.data.ui.feedback = "Progresso restaurado via código de backup.";
      return { ok: true, message: "Backup importado com sucesso!" };
    } catch (e) {
      return { ok: false, message: "Código de backup inválido ou corrompido." };
    }
  }

  global.VN.SaveSystem = {
    saveToSlot: saveToSlot,
    loadFromSlot: loadFromSlot,
    deleteSlot: deleteSlot,
    autoSave: autoSave,
    listAllSlots: listAllSlots,
    formatTimestamp: formatTimestamp,
    exportCurrentState: exportCurrentState,
    importStateFromCode: importStateFromCode
  };
})(window);
