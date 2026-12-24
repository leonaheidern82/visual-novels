(function (global) {
  "use strict";

  global.VN = global.VN || {};

  function applyEffects(state, effects) {
    if (!effects) return [];
    var clamp = global.VN.State.clamp;
    var olga = state.olga;
    var summary = [];

    if (typeof effects.trust === "number") {
      olga.trust = clamp(olga.trust + effects.trust, 0, 100);
      summary.push((effects.trust >= 0 ? "+" : "") + effects.trust + " Confiança");
    }
    if (typeof effects.affection === "number") {
      olga.affection = clamp(olga.affection + effects.affection, 0, 100);
      summary.push((effects.affection >= 0 ? "+" : "") + effects.affection + " Afeição");
    }
    if (typeof effects.stability === "number") {
      olga.stability = clamp(olga.stability + effects.stability, 0, 100);
      summary.push((effects.stability >= 0 ? "+" : "") + effects.stability + " Estabilidade");
    }
    if (typeof effects.socialBattery === "number") {
      olga.socialBattery = clamp(olga.socialBattery + effects.socialBattery, 0, 100);
    }
    // Bônus de clima: chuva acalma as conversas dentro do 404
    if (typeof effects.stability === "number" && effects.stability > 0 &&
        global.VN.State.getWeather(state) === "chuvoso" &&
        (state.meta.currentLocation || "").indexOf("apt_olga") === 0) {
      olga.stability = clamp(olga.stability + 2, 0, 100);
      summary.push("+2 Estabilidade (chuva no 404)");
    }
    if (typeof effects.energy === "number") {
      state.player.energy = clamp(state.player.energy + effects.energy, 0, state.player.maxEnergy);
    }
    if (typeof effects.money === "number") {
      state.player.money = Math.max(0, state.player.money + effects.money);
    }
    if (typeof effects.lockedDays === "number" && effects.lockedDays > 0) {
      olga.lockedDays = Math.max(olga.lockedDays, effects.lockedDays);
      summary.push("Porta fechada por " + olga.lockedDays + " dia(s)");
    }

    evaluateCrisisState(state, effects.forceCrisis);
    var unlockedStep = evaluateComfortProgression(state);
    if (unlockedStep) {
      summary.push("Novo passo: " + unlockedStep);
    }

    return summary;
  }

  function evaluateCrisisState(state, forceCrisis) {
    var olga = state.olga;
    if (forceCrisis || olga.stability < 25) {
      olga.inCrisis = true;
    } else if (olga.inCrisis && olga.stability >= 42) {
      olga.inCrisis = false;
    }
  }

  function evaluateComfortProgression(state) {
    var olga = state.olga;
    if (olga.inCrisis) return null;

    var labels = global.VN.Constants.COMFORT_ZONE_LABELS;
    var previous = olga.comfortZoneStep;

    if (olga.comfortZoneStep < 1 && olga.trust >= 25) {
      olga.comfortZoneStep = 1;
    } else if (olga.comfortZoneStep < 2 && olga.trust >= 42 && olga.stability >= 45) {
      olga.comfortZoneStep = 2;
    } else if (olga.comfortZoneStep < 3 && olga.trust >= 58 && olga.affection >= 35 && olga.stability >= 50) {
      olga.comfortZoneStep = 3;
    } else if (olga.comfortZoneStep < 4 && olga.trust >= 74 && state.flags.discussedTherapy && olga.stability >= 55) {
      olga.comfortZoneStep = 4;
    }

    return olga.comfortZoneStep > previous ? labels[olga.comfortZoneStep] : null;
  }

  function processEndOfDay(state) {
    var clamp = global.VN.State.clamp;
    var olga = state.olga;
    var notices = [];

    if (state.flags.promisedToReturnTonight) {
      state.flags.promisedToReturnTonight = false;
      olga.trust = clamp(olga.trust - 20, 0, 100);
      olga.stability = clamp(olga.stability - 15, 0, 100);
      olga.inCrisis = true;
      global.VN.Knowledge.unlockClue(state, "trigger_promessa_quebrada");
      notices.push("Você prometeu passar à noite e não foi (-20 Confiança, crise disparada).");
    }

    if (olga.lockedDays > 0) {
      olga.lockedDays -= 1;
      if (olga.lockedDays === 0) {
        notices.push("Olga parece menos fechada hoje após alguns dias de silêncio.");
      }
    }

    if (!olga.contactedToday) {
      // O aviso de trabalho tardio (Confiança 35+) evita que o silêncio conte como afastamento
      if (state.flags.lateWorkNotice) {
        notices.push("Seu aviso de trabalho tardio chegou a Olga; o silêncio de hoje não contou como afastamento.");
      } else {
        olga.daysIgnored += 1;
        if (olga.daysIgnored >= 3 && state.flags.metAtHallway) {
          olga.trust = clamp(olga.trust - 6, 0, 100);
          olga.stability = clamp(olga.stability - 10, 0, 100);
          olga.inCrisis = true;
          global.VN.Knowledge.unlockClue(state, "trigger_sumir");
          notices.push("Faz dias que vocês não se falam. O silêncio no 404 parece mais pesado.");
        }
      }
    } else {
      olga.daysIgnored = 0;
    }

    olga.contactedToday = false;
    olga.giftedToday = false;
    state.flags.lateWorkNotice = false;
    olga.socialBattery = clamp(olga.socialBattery + 25, 0, 100);

    return notices;
  }

  function canInteractAtDoor(state) {
    if (state.olga.lockedDays > 0) {
      return {
        allowed: false,
        reason: "A porta 404 continua completamente silenciosa. Depois da pressão recente, Olga precisa de mais " + state.olga.lockedDays + " dia(s) de espaço."
      };
    }
    if (state.olga.socialBattery < 12) {
      return {
        allowed: false,
        reason: "Ninguém responde atrás da porta 404, embora você ouça passos leves se afastando. Melhor respeitar o limite de energia social dela hoje."
      };
    }
    return { allowed: true };
  }

  function evaluateFinalEnding(state) {
    var o = state.olga;
    var f = state.flags;

    if (state.player.exhaustionDays >= 3) {
      return "ending_exhaustion";
    }
    if (o.trust < 25 || o.daysIgnored >= 5) {
      return "ending_closed_door";
    }
    if (o.comfortZoneStep >= 4 && o.trust >= 75 && o.affection >= 70 && f.attendedFirstTherapy && !o.inCrisis) {
      return "ending_true_open_sky";
    }
    if (o.affection >= 70 && o.trust >= 50 && (o.comfortZoneStep <= 2 || !f.attendedFirstTherapy)) {
      return "ending_codependency";
    }
    return "ending_neutral_neighbors";
  }

  function getMoodLabel(olga) {
    if (olga.lockedDays > 0) return "Porta fechada (" + olga.lockedDays + "d)";
    if (olga.inCrisis) return "Em crise / Retração";
    if (olga.socialBattery < 20) return "Exausta socialmente";
    if (olga.trust >= 70) return "Confiança profunda";
    if (olga.trust >= 45) return "Receptiva";
    if (olga.trust >= 25) return "Mais aberta";
    return "Reservada";
  }

  function getStabilityLabel(olga) {
    if (olga.stability < 25) return "Frágil (Crise)";
    if (olga.stability < 45) return "Sensível";
    if (olga.stability < 70) return "Equilibrada";
    return "Estável";
  }

  global.VN.OlgaPsychology = {
    applyEffects: applyEffects,
    evaluateCrisisState: evaluateCrisisState,
    evaluateComfortProgression: evaluateComfortProgression,
    processEndOfDay: processEndOfDay,
    canInteractAtDoor: canInteractAtDoor,
    evaluateFinalEnding: evaluateFinalEnding,
    getMoodLabel: getMoodLabel,
    getStabilityLabel: getStabilityLabel
  };
})(window);
