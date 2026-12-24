(function (global) {
  "use strict";

  global.VN = global.VN || {};

  function getActiveScene(state) {
    if (!state.meta.activeSceneId) return null;
    return global.VN_SCENES && global.VN_SCENES[state.meta.activeSceneId]
      ? global.VN_SCENES[state.meta.activeSceneId]
      : null;
  }

  function applyStepSideEffects(state, obj) {
    var feedbackParts = [];

    if (obj.effects) {
      var effSummary = global.VN.OlgaPsychology.applyEffects(state, obj.effects);
      if (effSummary.length) {
        feedbackParts.push(effSummary.join(", "));
      }
    }

    if (obj.setFlag) {
      Object.keys(obj.setFlag).forEach(function (flagKey) {
        state.flags[flagKey] = obj.setFlag[flagKey];
      });
    }

    if (obj.unlockClue) {
      if (global.VN.Knowledge.unlockClue(state, obj.unlockClue)) {
        feedbackParts.push("Nova anotação no Diário!");
      }
    }

    return feedbackParts;
  }

  function startScene(sceneId) {
    var state = global.VN.State.data;
    var scene = global.VN_SCENES && global.VN_SCENES[sceneId];
    if (!scene) return false;
    if (state.meta.gameOver && !scene.isEnding) return false;

    state.meta.activeSceneId = sceneId;
    state.meta.activeStepIndex = 0;

    if (scene.isEnding) {
      state.meta.endingId = sceneId;
      state.meta.endingTitle = scene.endingTitle || "Fim da História";
      if (scene.location) {
        state.meta.currentLocation = scene.location;
      }
    } else {
      state.olga.contactedToday = true;
    }

    if (state.seenScenes.indexOf(sceneId) === -1) {
      state.seenScenes.push(sceneId);
    }

    renderStepToState(state, scene, 0, []);
    return true;
  }

  function renderStepToState(state, scene, stepIndex, inheritedFeedback) {
    var step = scene.steps[stepIndex];
    if (!step) {
      finishScene(state, !scene.isEnding, inheritedFeedback, scene.isEnding);
      return;
    }

    state.meta.activeStepIndex = stepIndex;
    state.olga.visible = typeof step.visible === "boolean" ? step.visible : true;
    if (step.expression) {
      state.olga.expression = step.expression;
    }

    var parts = inheritedFeedback ? inheritedFeedback.slice() : [];
    var stepFeedback = applyStepSideEffects(state, step);
    parts = parts.concat(stepFeedback);

    state.ui.speaker = step.speaker || "Narrador";
    state.ui.text = step.text || "";
    state.ui.feedback = scene.isEnding ? (scene.endingTitle || "") : parts.join(" • ");
  }

  function getAvailableChoices(state) {
    var scene = getActiveScene(state);
    if (!scene) return [];
    var step = scene.steps[state.meta.activeStepIndex];
    if (!step || !step.choices) return [];

    return step.choices
      .map(function (choice, idx) { return { choice: choice, index: idx }; })
      .filter(function (entry) {
        if (typeof entry.choice.condition === "function") {
          return entry.choice.condition(state);
        }
        return true;
      });
  }

  function selectChoice(choiceIndex, uiCallbacks) {
    var state = global.VN.State.data;
    var scene = getActiveScene(state);
    if (!scene) return;

    var step = scene.steps[state.meta.activeStepIndex];
    if (!step || !step.choices || !step.choices[choiceIndex]) return;

    var choice = step.choices[choiceIndex];
    var feedbackParts = applyStepSideEffects(state, choice);

    if (choice.openGiftModal && uiCallbacks && uiCallbacks.openGift) {
      state.meta.activeSceneId = null;
      state.meta.activeStepIndex = 0;
      uiCallbacks.openGift();
      return;
    }

    if (choice.nextScene) {
      startScene(choice.nextScene);
      return;
    }

    if (typeof choice.nextStep === "number") {
      renderStepToState(state, scene, choice.nextStep, feedbackParts);
      return;
    }

    finishScene(state, !scene.isEnding, feedbackParts, scene.isEnding);
  }

  function advanceStep() {
    var state = global.VN.State.data;
    var scene = getActiveScene(state);
    if (!scene) return;

    var currentStep = scene.steps[state.meta.activeStepIndex];
    if (currentStep && currentStep.choices && currentStep.choices.length > 0) {
      return;
    }

    if (currentStep && currentStep.endGame) {
      finishScene(state, false, [scene.endingTitle || "Fim da História"], true);
      return;
    }

    if (currentStep && currentStep.endTurn) {
      finishScene(state, true, state.ui.feedback ? [state.ui.feedback] : [], false);
      return;
    }

    var nextIdx = state.meta.activeStepIndex + 1;
    if (nextIdx < scene.steps.length) {
      renderStepToState(state, scene, nextIdx, []);
    } else {
      finishScene(state, !scene.isEnding, state.ui.feedback ? [state.ui.feedback] : [], scene.isEnding);
    }
  }

  function finishScene(state, shouldAdvanceTurn, feedbackParts, isEnding) {
    state.meta.activeSceneId = null;
    state.meta.activeStepIndex = 0;

    if (isEnding) {
      state.meta.gameOver = true;
      state.ui.feedback = state.meta.endingTitle || "Fim da História";
      return;
    }

    var parts = (feedbackParts || []).filter(Boolean);
    if (shouldAdvanceTurn) {
      var turnResult = global.VN.TimeAndAction.advanceTurn(state);
      if (turnResult.triggeredEnding) {
        return;
      }
      if (turnResult.notices.length > 0) {
        parts = parts.concat(turnResult.notices);
      }
    }
    state.ui.feedback = parts.join(" • ") || "Cena concluída.";
  }

  function isSceneActive(state) {
    return Boolean(state.meta.activeSceneId);
  }

  global.VN.Engine = {
    startScene: startScene,
    getActiveScene: getActiveScene,
    getAvailableChoices: getAvailableChoices,
    selectChoice: selectChoice,
    advanceStep: advanceStep,
    isSceneActive: isSceneActive
  };
})(window);
