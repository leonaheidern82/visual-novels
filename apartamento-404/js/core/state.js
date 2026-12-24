(function (global) {
  "use strict";

  global.VN = global.VN || {};

  var PERIOD_NAMES = ["Manhã", "Tarde", "Noite"];
  var PERIOD_CLASSES = ["period-morning", "period-afternoon", "period-night"];

  var COMFORT_ZONE_LABELS = [
    "Corredor / Porta",
    "Apartamento 404",
    "Lavanderia / Seu Apt.",
    "Telhado do Prédio",
    "Cafeteria / Terapeuta"
  ];

  var WEATHER_LABELS = ["Ensolarado", "Nublado", "Chuvoso"];
  var WEATHER_KEYS = ["ensolarado", "nublado", "chuvoso"];

  // Determinístico pelo dia: consistente entre loads e entre save/load
  function getWeatherIndex(state) {
    return (state.meta.day * 7 + Math.floor((state.meta.day - 1) / 5) * 2) % 3;
  }

  function getWeather(state) {
    return WEATHER_KEYS[getWeatherIndex(state)];
  }

  function getWeatherLabel(state) {
    return WEATHER_LABELS[getWeatherIndex(state)];
  }

  function isWeekend(state) {
    var w = (state.meta.day - 1) % 7;
    return w === 5 || w === 6;
  }

  function getWeekdayLabel(state) {
    var w = (state.meta.day - 1) % 7;
    return w === 5 ? "Sábado" : (w === 6 ? "Domingo" : "");
  }

  function createInitialState() {
    return {
      meta: {
        day: 1,
        maxDays: 30,
        periodIndex: 0,
        currentLocation: "apt_protagonista",
        activeSceneId: null,
        activeStepIndex: 0,
        gameOver: false,
        endingId: null,
        endingTitle: ""
      },
      player: {
        money: 450.0,
        energy: 100,
        maxEnergy: 100,
        pantryFood: 3,
        exhaustionDays: 0,
        inventory: []
      },
      olga: {
        trust: 10,
        affection: 5,
        stability: 45,
        socialBattery: 60,
        comfortZoneStep: 0,
        inCrisis: false,
        lockedDays: 0,
        daysIgnored: 0,
        contactedToday: false,
        giftedToday: false,
        lastGiftId: null,
        sameGiftStreak: 0,
        giftHistory: [],
        expression: "guarded",
        visible: false
      },
      discoveredClues: [],
      seenScenes: [],
      flags: {
        metAtHallway: false,
        fixedKitchenSink: false,
        sharedUmbrella: false,
        discussedTherapy: false,
        attendedFirstTherapy: false,
        cafeDateDone: false,
        promisedToReturnTonight: false,
        lateWorkNotice: false,
        studySupportDone: false
      },
      ui: {
        speaker: "Narrador",
        text: "Dia 1. Você termina de organizar sua mesa de home office no apartamento 402. Do outro lado do corredor, a porta 404 permanece fechada na maior parte do tempo — exceto por entregas deixadas no capacho e música baixa de madrugada.",
        feedback: "Use o painel à direita para trabalhar, fazer compras ou ir ao corredor."
      }
    };
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function formatMoney(amount) {
    return "R$ " + amount.toFixed(2).replace(".", ",");
  }

  global.VN.Constants = {
    PERIOD_NAMES: PERIOD_NAMES,
    PERIOD_CLASSES: PERIOD_CLASSES,
    COMFORT_ZONE_LABELS: COMFORT_ZONE_LABELS
  };

  global.VN.State = {
    data: createInitialState(),
    reset: function () {
      this.data = createInitialState();
      return this.data;
    },
    clamp: clamp,
    formatMoney: formatMoney,
    getWeather: getWeather,
    getWeatherLabel: getWeatherLabel,
    isWeekend: isWeekend,
    getWeekdayLabel: getWeekdayLabel
  };
})(window);
