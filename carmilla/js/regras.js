/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Regras determinísticas compartilhadas entre motor.js e build/simular.js.
   Não manipula o DOM.
   ============================================================================ */

(function (raiz, fabrica) {
  const REGRAS = fabrica();
  raiz.REGRAS = REGRAS;
  if (typeof module === "object" && module.exports) module.exports = REGRAS;
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function estadoNovo() {
    return {
      versao: DADOS.versao,
      dia: 1,
      faixa: 0,
      unidades: DADOS.config.unidadesPorFaixa,
      local: "aposentos",
      recursos: Object.assign({}, DADOS.recursosIniciais),
      inventario: Object.assign({}, DADOS.inventarioInicial),
      vinculo: { carmilla: 0 },
      tensao: 0,
      sede: 0,
      alertaVilarejo: 0,
      viradasVistas: {},
      foco: "carmilla",
      estados: { anemia: 0, torpor: 0, calafrio: 0 },
      exaustao: 0,
      pericias: [],
      cena: "abertura",
      passo: 0,
      flags: {},
      eventosVistos: {},
      reservas: {},
      diario: [],
      conversouNaFaixa: {},
      explorouNoDia: {},
      cacouNaNoite: {},
      usouNaFaixa: {},
      ultimaFaixaEncerrada: null,
      retornoFaixa: null,
      retornoVirada: null,
      viradaPendente: null,
      semente: 123456789,
      terminal: false,
      desfecho: null,
      contadorFalas: 0,
    };
  }

  function clampar(v, min, max) { return Math.min(max, Math.max(min, v)); }

  function roletar(S) {
    S.semente = (S.semente * 1103515245 + 12345) & 0x7fffffff;
    return S.semente / 0x7fffffff;
  }

  function registrarDiario(S, texto) {
    S.diario.unshift({ dia: S.dia, faixa: S.faixa, texto: texto });
    if (S.diario.length > 40) S.diario.length = 40;
  }

  function atoDoDia(dia) {
    if (dia <= 6) return 1;
    if (dia <= 12) return 2;
    if (dia <= 18) return 3;
    if (dia <= 24) return 4;
    return 5;
  }

  function rotuloRecurso(chave) {
    return (DADOS.rotulosRecurso && DADOS.rotulosRecurso[chave]) || chave;
  }

  function nomeItem(chave) {
    const item = DADOS.itens && DADOS.itens[chave];
    return item ? item.nome : rotuloRecurso(chave);
  }

  function estagioDe(S) {
    const v = S.vinculo.carmilla || 0;
    let atual = DADOS.estagios[0];
    for (const e of DADOS.estagios) if (v >= e.minimo) atual = e;
    return atual;
  }

  function rotuloTensao(S) {
    for (const faixa of DADOS.tensaoFaixas) if (S.tensao <= faixa.maximo) return faixa.rotulo;
    return DADOS.tensaoFaixas[DADOS.tensaoFaixas.length - 1].rotulo;
  }

  function subirVinculo(S, quanto) {
    const atual = estagioDe(S);
    const proximo = DADOS.estagios.find((e) => e.minimo > atual.teto);

    let ganho = quanto;
    if (ganho > 0 && S.tensao >= 70) ganho = Math.max(1, Math.ceil(ganho / 2));

    let limite;
    if (proximo && proximo.minDia && S.dia < proximo.minDia) {
      limite = atual.teto;
    } else {
      limite = proximo ? Math.max(atual.teto, proximo.minimo) : 100;
    }

    const antes = atual.nivel;
    S.vinculo.carmilla = clampar(Math.max(0, (S.vinculo.carmilla || 0) + ganho), 0, limite);
    const depois = estagioDe(S).nivel;
    if (depois > antes) agendarVirada(S, depois);
  }

  function subirTensao(S, quanto) {
    const antes = rotuloTensao(S);
    S.tensao = clampar(S.tensao + quanto, 0, 100);
    const depois = rotuloTensao(S);
    if (antes !== depois) registrarDiario(S, "Clima com Carmilla: " + depois.toLowerCase() + ".");
  }

  function agendarVirada(S, nivel) {
    const estagio = DADOS.estagios.find((e) => e.nivel === nivel);
    const destino = estagio && estagio.virada;
    if (destino && !S.viradasVistas["carmilla" + nivel] && DADOS.cenas[destino]) {
      S.viradaPendente = { quem: "carmilla", nivel, destino };
    }
  }

  function requisitoAtendido(S, req) {
    if (!req) return { ok: true };
    if (req.flag && !S.flags[req.flag]) return { ok: false, motivo: "Você ainda não preparou isso." };
    if (req.semFlag && S.flags[req.semFlag]) return { ok: false, motivo: "Isso já foi feito." };
    if (req.pericia) {
      const precisa = Array.isArray(req.pericia) ? req.pericia : [req.pericia];
      if (!precisa.some((p) => S.pericias.includes(p))) return { ok: false, motivo: "Você ainda não domina essa perícia." };
    }
    if (req.semPericia && S.pericias.includes(req.semPericia)) return { ok: false, motivo: "Você já aprendeu isso." };
    if (req.dia != null && S.dia < req.dia) return { ok: false, motivo: "Ainda não é hora para isso." };

    for (const chave of Object.keys(req)) {
      if (["flag", "semFlag", "pericia", "semPericia", "dia"].includes(chave)) continue;
      if (chave === "vinculo" || chave === "devocao") {
        if ((S.vinculo.carmilla || 0) < req[chave]) return { ok: false, motivo: "Ainda não há devoção suficiente." };
        continue;
      }
      if (chave === "tensaoAte") {
        if (S.tensao > req[chave]) return { ok: false, motivo: "A tensão entre vocês está alta demais." };
        continue;
      }
      if (chave === "tensao") {
        if (S.tensao < req[chave]) return { ok: false, motivo: "Isso só ocorre em clima de ruptura." };
        continue;
      }
      const precisa = req[chave];
      if ((S.recursos[chave] || 0) >= precisa) continue;
      if ((S.inventario[chave] || 0) >= precisa) continue;
      if (chave === "xp") return { ok: false, motivo: "Experiência insuficiente." };
      return { ok: false, motivo: "Falta " + nomeItem(chave).toLowerCase() + "." };
    }
    return { ok: true };
  }

  function aplicarEfeitos(S, ef) {
    if (!ef) return;
    for (const chave of Object.keys(ef)) {
      const valor = ef[chave];
      if (chave === "flag" || chave === "flag2") { S.flags[valor] = true; continue; }
      if (chave === "vinculo" || chave === "devocao") { subirVinculo(S, valor); continue; }
      if (chave === "tensao") { subirTensao(S, valor); continue; }
      if (chave === "sede") { S.sede = clampar(S.sede + valor, 0, 3); continue; }
      if (chave === "alertaVilarejo") {
        let delta = valor;
        if (delta > 0 && (S.pericias.includes("furtividade_urbana") || (S.inventario.capa_escura || 0) > 0)) {
          delta = Math.max(0, delta - 1);
        }
        S.alertaVilarejo = clampar(S.alertaVilarejo + delta, 0, 3);
        continue;
      }
      if (chave === "pericia") { if (!S.pericias.includes(valor)) S.pericias.push(valor); continue; }
      if (chave === "local") { S.local = valor; continue; }
      if (chave in S.estados) { S.estados[chave] = clampar((S.estados[chave] || 0) + valor, 0, 2); continue; }
      if (S.recursos[chave] != null) {
        S.recursos[chave] = Math.max(0, S.recursos[chave] + valor);
        if (chave === "vitalidade") S.recursos.vitalidade = Math.min(100, S.recursos.vitalidade);
        if (chave === "calor" || chave === "provisoes") S.recursos[chave] = Math.min(12, S.recursos[chave]);
        continue;
      }
      if (S.inventario[chave] != null) {
        S.inventario[chave] = Math.max(0, S.inventario[chave] + valor);
        continue;
      }
      S.flags[chave] = valor;
    }
  }

  function poolEventos(S, local, tipo) {
    const ato = atoDoDia(S.dia);
    const alvoTipo = tipo || "explorar";
    return (DADOS.eventos || []).filter((ev) =>
      (ev.local === local || ev.local == null) &&
      ev.tipo === alvoTipo &&
      (ev.atos || [1, 2, 3, 4, 5]).includes(ato) &&
      !S.eventosVistos[ev.id] &&
      requisitoAtendido(S, ev.requer).ok &&
      (ev.exigeFlags || []).every((f) => S.flags[f]) &&
      !(ev.excluiFlags || []).some((f) => S.flags[f])
    );
  }

  function proximoEvento(S, local, tipo) {
    const lista = poolEventos(S, local, tipo);
    if (lista.length) {
      const sorteado = lista[Math.floor(roletar(S) * lista.length)];
      S.eventosVistos[sorteado.id] = true;
      if (sorteado.titulo) registrarDiario(S, sorteado.titulo + " (" + local + ").");
      return sorteado.id;
    }
    if (tipo === "conversa") return "conv_silencio";
    if (tipo === "cacar") return "evt_caca_padrao";
    if (local === "estufa") return "evt_vazia_estufa";
    const resto = S.reservas[local] != null ? S.reservas[local] : DADOS.config.reservasPorLocal;
    if (resto > 0) {
      S.reservas[local] = resto - 1;
      return DADOS.cenas["evt_vazia_" + local] ? "evt_vazia_" + local : "evt_vazia_generica";
    }
    return DADOS.cenas["evt_flavor_" + local] ? "evt_flavor_" + local : "evt_flavor_generica";
  }

  function converterAlimento(S, avisos) {
    const ordem = ["pao_centeio", "vinho_antigo", "frutas_bosque", "caca_fria"];
    for (const id of ordem) {
      if ((S.inventario[id] || 0) > 0 && DADOS.itens[id] && DADOS.itens[id].uso) {
        S.inventario[id] -= 1;
        aplicarEfeitos(S, DADOS.itens[id].uso);
        avisos.push("A mochila salvou a madrugada: " + DADOS.itens[id].nome.toLowerCase() + " virou provisão.");
        registrarDiario(S, "Converteu " + DADOS.itens[id].nome.toLowerCase() + " na madrugada.");
        return true;
      }
    }
    return false;
  }

  function processarNoite(S) {
    const avisos = [];
    const consumo = DADOS.config.consumoPorNoite;
    let faltou = false;

    if (S.flags.lareira_acesa) S.recursos.calor = Math.min(12, S.recursos.calor + 1);

    for (const chave of Object.keys(consumo)) {
      const precisa = consumo[chave];
      if ((S.recursos[chave] || 0) >= precisa) {
        S.recursos[chave] -= precisa;
      } else if (chave === "provisoes" && converterAlimento(S, avisos)) {
        S.recursos.provisoes = Math.max(0, S.recursos.provisoes - precisa);
      } else {
        S.recursos[chave] = 0;
        faltou = true;
        S.exaustao += 1;
        S.recursos.vitalidade = Math.max(0, S.recursos.vitalidade - 6);
        subirTensao(S, 2);
        avisos.push(chave === "calor"
          ? "O frio das pedras de Karnstein atravessou o quarto até o amanhecer."
          : "A falta de provisões pesou mais que o silêncio da madrugada.");
      }
    }

    if (!faltou) {
      S.exaustao = Math.max(0, S.exaustao - 1);
      S.recursos.vitalidade = Math.min(100, S.recursos.vitalidade + 4);
    }

    const alquimia = S.pericias.includes("alquimia");
    if (S.estados.anemia > 0) {
      S.recursos.vitalidade = Math.max(0, S.recursos.vitalidade - 3 * S.estados.anemia);
      if (S.estados.anemia === 1 && !alquimia && !S.flags.tonico_hoje && S.recursos.vitalidade < 50) {
        S.estados.anemia = 2;
        avisos.push("A anemia se agravou durante a madrugada.");
      }
    }
    if (S.estados.torpor > 0) {
      S.recursos.vitalidade = Math.max(0, S.recursos.vitalidade - 2 * S.estados.torpor);
    }
    if (S.estados.calafrio > 0) {
      S.recursos.vitalidade = Math.max(0, S.recursos.vitalidade - 4 * S.estados.calafrio);
      if (S.estados.calafrio === 1 && !S.flags.elixir_hoje && S.recursos.vitalidade < 45) {
        S.estados.calafrio = 2;
        avisos.push("O calafrio virou febre antes do alvorecer.");
      }
    }
    if (S.exaustao >= 2) {
      S.recursos.vitalidade = Math.max(0, S.recursos.vitalidade - 6);
      avisos.push("Noites seguidas sem cuidado começaram a cobrar o corpo.");
    }

    if (!S.flags.saciada_hoje) {
      S.sede = clampar(S.sede + 1, 0, 3);
      if (S.sede >= 3) {
        subirTensao(S, 3);
        avisos.push("A sede de Carmilla chegou ao limite; o olhar dela arde em silêncio.");
      }
    }

    delete S.flags.tonico_hoje;
    delete S.flags.elixir_hoje;
    delete S.flags.sais_hoje;
    delete S.flags.saciada_hoje;

    if (S.recursos.vitalidade <= 0) return { avisos, morte: true };
    if (S.recursos.vitalidade <= 35) avisos.push("Carmilla observa sua palidez: “Você está se apagando diante de mim.”");
    if (S.recursos.vitalidade <= 20) avisos.push("ESTADO CRÍTICO: se a vitalidade zerar, o ciclo termina. Trate a anemia e recupere forças.");
    return { avisos, morte: false };
  }

  function encerrarFaixa(S) {
    const chave = S.dia + "-" + S.faixa;
    if (S.ultimaFaixaEncerrada === chave) return { semEfeito: true, avisos: [] };
    S.ultimaFaixaEncerrada = chave;

    let avisos = [];
    let morte = false;
    if (S.faixa === DADOS.config.indiceNoite) {
      const noite = processarNoite(S);
      avisos = noite.avisos;
      morte = noite.morte;
    }

    S.faixa += 1;
    if (S.faixa >= DADOS.config.faixas.length) {
      S.faixa = 0;
      S.dia += 1;
      S.explorouNoDia = {};
      S.cacouNaNoite = {};
    }
    S.unidades = DADOS.config.unidadesPorFaixa;
    S.conversouNaFaixa = {};
    S.usouNaFaixa = {};

    if (morte) return { morte: true, avisos };
    if (S.dia > DADOS.config.dias) {
      S.dia = DADOS.config.dias;
      S.faixa = DADOS.config.indiceNoite;
      S.retornoFaixa = "carmilla_final_decisao";
      return { avisos: avisos.concat("O trigésimo amanhecer chegou."), prazoEstourou: true };
    }
    return { avisos };
  }

  function destinoAposFaixa(S) {
    if (S.faixa === DADOS.config.indiceNoite) {
      const noite = (DADOS.noites || {})[String(S.dia)];
      if (noite && DADOS.cenas[noite]) return noite;
      return "carmilla_noite_padrao";
    }
    const ag = (DADOS.agenda || {})[S.dia + "-" + S.faixa];
    if (ag && DADOS.cenas[ag]) return ag;
    return "hub_" + S.local;
  }

  function expressaoDaCena(S, cena) {
    if (cena.visual === "auto") {
      if (S.sede >= 3) return "faminta";
      if (S.recursos.vitalidade <= 35 && S.estados.anemia >= 1) {
        return S.tensao > 40 ? "predadora" : "vulneravel";
      }
      if (S.sede === 2 || S.recursos.vitalidade <= 35) return "languida";
    }
    return cena.expressao || "neutra";
  }

  function iniciarCena(S, id, passo) {
    const cena = DADOS.cenas[id];
    if (!cena) { S.terminal = true; S.desfecho = "sono_karnstein"; return; }
    S.cena = id;
    S.passo = passo || 0;
    const exp = expressaoDaCena(S, cena);
    REGRAS._ultimaCena = { id, fundo: cena.fundo, expressao: exp, personagem: cena.personagem !== null };
    if (REGRAS._out && REGRAS._out.cena) REGRAS._out.cena(id, cena, exp, cena.personagem !== null);
  }

  function textoVariante(S, passo) {
    const fixo = passo.narrador != null ? passo.narrador : passo.texto;
    if (passo.porEstagio) {
      const nivel = String(estagioDe(S).nivel);
      if (passo.porEstagio[nivel]) return passo.porEstagio[nivel];
      const niveis = Object.keys(passo.porEstagio).map(Number).sort((a, b) => b - a);
      for (const n of niveis) if (n < Number(nivel)) return passo.porEstagio[String(n)];
      return fixo;
    }
    if (passo.porTensao) {
      const idx = DADOS.tensaoFaixas.findIndex((f) => S.tensao <= f.maximo);
      if (passo.porTensao[String(idx)]) return passo.porTensao[String(idx)];
      const chaves = Object.keys(passo.porTensao).map(Number).sort((a, b) => a - b);
      for (const n of chaves) if (n < idx) return passo.porTensao[String(n)];
      return fixo;
    }
    return fixo;
  }

  function ambienteDesbloqueado(S, id) {
    const amb = (DADOS.ambientes || {})[id];
    if (!amb) return false;
    if (amb.desbloqueioDia != null) {
      const antecipa = (S.inventario.planta_castelo || 0) >= 1 ? 1 : 0;
      if (S.dia < amb.desbloqueioDia - antecipa) return false;
    }
    if (amb.desbloqueioFlag && !S.flags[amb.desbloqueioFlag] && !(S.inventario[amb.desbloqueioFlag] > 0)) return false;
    return true;
  }

  function opcoesDoHub(S) {
    const amb = (DADOS.ambientes || {})[S.local] || {};
    const opts = [];
    if (amb.explorar) opts.push({ texto: amb.explorar, acao: "explorar", hub: true });
    if (amb.vasculhar) opts.push({ texto: amb.vasculhar, acao: "vasculhar", hub: true });
    if (amb.cacar) opts.push({ texto: amb.cacar, acao: "cacar", hub: true });
    if (amb.companhia !== false) opts.push({ texto: "Conversar com Carmilla", acao: "conversar", alvo: "carmilla", hub: true });
    for (const dest of amb.conecta || []) {
      if (!ambienteDesbloqueado(S, dest)) continue;
      const alvo = DADOS.ambientes[dest];
      opts.push({ texto: "Ir " + alvo.ir, acao: "mover", alvo: dest, hub: true });
    }
    opts.push({ texto: "Descansar um pouco", acao: "descansar", hub: true });
    opts.push({ texto: "Encerrar a faixa aqui", fimFaixa: true, hub: true });
    return opts;
  }

  function custoDe(S, tipo) {
    let custo = DADOS.config.custos[tipo] != null ? DADOS.config.custos[tipo] : 0;
    if (tipo === "mover" && (S.estados.torpor || 0) > 0) custo += S.estados.torpor;
    return custo;
  }

  function podePagar(S, tipo) { return S.unidades >= custoDe(S, tipo); }

  function motivoBloqueio(S, op) {
    const tipo = op.acao;
    if (tipo === "conversar" && S.conversouNaFaixa[op.alvo || "carmilla"]) return "Já conversaram o bastante nesta faixa.";
    if ((tipo === "explorar" || tipo === "vasculhar") && S.explorouNoDia[S.local + ":" + tipo]) return "Você já examinou este lugar nesta noite.";
    if (tipo === "cacar" && S.cacouNaNoite[S.local]) return "Carmilla já caçou nesta área hoje.";
    if (tipo === "descansar" && S.conversouNaFaixa[S.local + ":descanso"]) return "Você já descansou aqui nesta faixa.";
    if (tipo === "mover" && !ambienteDesbloqueado(S, op.alvo)) return "A névoa ainda fecha este caminho.";
    return null;
  }

  function avaliarOpcoes(S, opcoes) {
    return opcoes.map((op) => {
      const req = requisitoAtendido(S, op.requer);
      const semUnidade = op.acao && !podePagar(S, op.acao);
      const jaFeita = motivoBloqueio(S, op);
      const bloqueada = !req.ok || semUnidade || !!jaFeita;
      const motivo = jaFeita || (!req.ok ? req.motivo : "Sem fôlego (" + custoDe(S, op.acao) + ") para isso.");
      return { op, bloqueada, motivo };
    });
  }

  function fimDaCena(id) { const c = DADOS.cenas[id]; return c ? c.passos.length : 0; }

  function consumirVirada(S, destino, fecha) {
    if (!S.viradaPendente) return false;
    const v = S.viradaPendente;
    S.viradaPendente = null;
    S.viradasVistas[v.quem + v.nivel] = true;
    if (!S.retornoVirada) S.retornoVirada = { cena: destino, fecha: !!fecha };
    iniciarCena(S, v.destino);
    return true;
  }

  function encerrarVirada(S) {
    if (S.viradaPendente) return consumirVirada(S, S.cena, false);
    if (!S.retornoVirada) return false;
    const volta = S.retornoVirada;
    S.retornoVirada = null;
    iniciarCena(S, volta.cena, volta.fecha ? fimDaCena(volta.cena) : 0);
    return true;
  }

  function transitar(S, destino, fecha) {
    if (!S.retornoVirada && consumirVirada(S, destino, fecha)) return true;
    iniciarCena(S, destino, 0);
    return false;
  }

  function emitirTexto(S, nome, corpo, tipo) {
    S.contadorFalas += 1;
    if (REGRAS._out && REGRAS._out.texto) REGRAS._out.texto(nome, corpo, tipo);
  }

  function finalizar(S, id) {
    S.terminal = true;
    S.desfecho = id;
    if (REGRAS._out && REGRAS._out.terminal) REGRAS._out.terminal(id);
  }

  function concluirFaixa(S) {
    const chave = S.dia + "-" + S.faixa;
    if (S.ultimaFaixaEncerrada === chave) return;
    const res = encerrarFaixa(S);
    if (res.morte) {
      emitirTexto(S, "", (res.avisos || []).join(" "), "narrador");
      finalizar(S, "sono_karnstein");
      return;
    }
    if (res.semEfeito) return;
    const destino = S.retornoFaixa || destinoAposFaixa(S);
    S.retornoFaixa = null;
    const transicao = ["Noite " + S.dia + ", " + DADOS.config.faixas[S.faixa] + "."].concat(res.avisos || []).join(" ");
    emitirTexto(S, "", transicao, "narrador");
    iniciarCena(S, DADOS.cenas[destino] ? destino : "abertura", 0);
    if (REGRAS._out && REGRAS._out.autoSave) REGRAS._out.autoSave();
  }

  function executarAcao(S, passo) {
    const tipo = passo.acao;
    const bloqueio = motivoBloqueio(S, passo);
    if (bloqueio) { emitirTexto(S, "", bloqueio, "narrador"); return; }
    if (!podePagar(S, tipo)) { if (REGRAS._out && REGRAS._out.semFolegio) REGRAS._out.semFolegio(); return; }

    S.unidades = Math.max(0, S.unidades - custoDe(S, tipo));
    if (tipo === "conversar") S.conversouNaFaixa[passo.alvo || "carmilla"] = true;
    if (tipo === "descansar") { S.conversouNaFaixa[S.local + ":descanso"] = true; aplicarEfeitos(S, { vitalidade: 3 }); emitirTexto(S, "", "Você recupera o fôlego por alguns minutos enquanto o silêncio do castelo se acomoda.", "narrador"); return; }
    if (tipo === "explorar" || tipo === "vasculhar") S.explorouNoDia[S.local + ":" + tipo] = true;
    if (tipo === "cacar") S.cacouNaNoite[S.local] = true;

    if (tipo === "conversar") { aplicarEfeitos(S, passo.efeitos); transitar(S, proximoEvento(S, S.local, "conversa")); return; }
    if (tipo === "explorar" || tipo === "vasculhar" || tipo === "cacar") {
      aplicarEfeitos(S, passo.efeitos);
      transitar(S, proximoEvento(S, S.local, tipo));
      return;
    }
    if (tipo === "mover") {
      const dest = passo.alvo;
      if (!S.eventosVistos["visita_" + dest]) {
        S.eventosVistos["visita_" + dest] = true;
        aplicarEfeitos(S, { xp: 3 });
        registrarDiario(S, "Primeira visita a " + DADOS.ambientes[dest].nome + ".");
      }
      S.local = dest;
      aplicarEfeitos(S, passo.efeitos);
      transitar(S, "hub_" + dest);
      return;
    }
    aplicarEfeitos(S, passo.efeitos);
  }

  function avancar(S) {
    let guardas = 0;
    while (guardas++ < 2000) {
      if (S.terminal) return;
      const cena = DADOS.cenas[S.cena];
      if (!cena) { finalizar(S, "sono_karnstein"); return; }
      if (S.passo >= cena.passos.length) {
        if (encerrarVirada(S)) continue;
        concluirFaixa(S);
        if (S.terminal) return;
        continue;
      }
      const passo = cena.passos[S.passo];
      S.passo += 1;
      if (!passo.acao && passo.efeitos) aplicarEfeitos(S, passo.efeitos);
      if (passo.expressao && REGRAS._out && REGRAS._out.personagem) {
        REGRAS._out.personagem("carmilla", passo.expressao);
      }
      if (passo.narrador != null) { emitirTexto(S, "", textoVariante(S, passo), "narrador"); return; }
      if (passo.fala) { emitirTexto(S, DADOS.personagens[passo.fala].nome, textoVariante(S, passo), passo.fala); return; }
      if (passo.escolhaHub) { if (REGRAS._out && REGRAS._out.escolha) REGRAS._out.escolha(passo, avaliarOpcoes(S, opcoesDoHub(S))); return; }
      if (passo.escolha) { if (REGRAS._out && REGRAS._out.escolha) REGRAS._out.escolha(passo, avaliarOpcoes(S, passo.opcoes || [])); return; }
      if (passo.acao) { executarAcao(S, passo); continue; }
      if (passo.fimFaixa) {
        if (passo.vai) S.retornoFaixa = passo.vai;
        if (consumirVirada(S, S.cena, true)) continue;
        concluirFaixa(S);
        if (S.terminal) return;
        continue;
      }
      if (passo.vai) { transitar(S, passo.vai); continue; }
      if (passo.vaiHub) { transitar(S, "hub_" + S.local); continue; }
      if (passo.desfecho) { finalizar(S, passo.desfecho); return; }
    }
    finalizar(S, "sono_karnstein");
  }

  function escolher(S, op) {
    if (S.terminal) return;
    if (op.acao) {
      const cenaAntes = S.cena;
      executarAcao(S, op);
      if (op.hub && !op.fimFaixa && S.cena === cenaAntes) {
        const hubCena = DADOS.cenas[S.cena];
        if (hubCena) S.passo = Math.max(0, hubCena.passos.length - 1);
      }
    } else {
      aplicarEfeitos(S, op.efeitos);
      if (op.fimFaixa) {
        S.retornoFaixa = op.vai || null;
        if (!consumirVirada(S, op.vai || S.cena, true)) concluirFaixa(S);
      } else if (op.vai) {
        transitar(S, op.vai);
      }
    }
    avancar(S);
  }

  function usarItem(S, itemId) {
    const item = (DADOS.itens || {})[itemId];
    if (!item || !item.uso) return { ok: false, motivo: "Este objeto não tem uso direto." };
    if ((S.inventario[itemId] || 0) < 1) return { ok: false, motivo: "Sem unidades disponíveis." };
    if (S.usouNaFaixa[itemId]) return { ok: false, motivo: "Você já usou este item nesta faixa." };
    S.usouNaFaixa[itemId] = true;
    S.inventario[itemId] -= 1;
    aplicarEfeitos(S, item.uso);
    if (item.nomeRegistro) registrarDiario(S, item.nomeRegistro);
    return { ok: true };
  }

  function iniciarPartida(S) {
    REGRAS._ultimaCena = null;
    iniciarCena(S, "abertura", 0);
    avancar(S);
  }

  return {
    estadoNovo, iniciarPartida, avancar, escolher, usarItem,
    roletar, registrarDiario, estagioDe, rotuloTensao, requisitoAtendido,
    aplicarEfeitos, opcoesDoHub, avaliarOpcoes, ambienteDesbloqueado,
    custoDe, podePagar, atoDoDia, proximoEvento, processarNoite,
    destinoAposFaixa, expressaoDaCena, textoVariante,
  };
});
