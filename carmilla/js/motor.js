/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Motor de apresentação: palco PC-98, troca automática de traje (camisola /
   casaco de pele), HUD, sobreposições, gravação v1 e roteador de entrada.
   ============================================================================ */

(function () {
  "use strict";

  const CHAVE_SAVE = "kvn_save_v1_slot";
  const CHAVE_AUTO = "kvn_save_v1_auto";

  let S = null;
  let modoTexto = null;
  let textoAtual = "";
  let fundoAtual = "floresta";
  let sobreposicaoAberta = null;

  const $ = (sel) => document.querySelector(sel);
  const criar = (tag, cls, txt) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt != null) el.textContent = txt;
    return el;
  };

  function atualizarHUD() {
    if (!S) return;
    $("#hud-tempo").textContent = "Noite " + S.dia + "/" + DADOS.config.dias + " · " + (DADOS.config.faixas[S.faixa] || "");
    $("#hud-unidades").textContent = "◆".repeat(S.unidades) + "◇".repeat(Math.max(0, DADOS.config.unidadesPorFaixa - S.unidades));
    $("#hud-recursos").textContent =
      "Calor " + S.recursos.calor +
      " · Prov " + S.recursos.provisoes +
      " · Vit " + S.recursos.vitalidade +
      " · Sede " + S.sede + "/3" +
      " · Alerta " + S.alertaVilarejo + "/3";
    const est = REGRAS.estagioDe(S);
    $("#hud-confianca").textContent = "Carmilla · " + est.rotulo + " (" + S.vinculo.carmilla + ") · " + REGRAS.rotuloTensao(S);
  }

  function pintarCenario(id) {
    fundoAtual = id;
    const c = DADOS.cenarios[id];
    const camada = $("#cenario");
    if (!c) { camada.style.backgroundImage = "none"; $("#local-nome").textContent = ""; return; }
    camada.style.backgroundImage = 'url("pic/kvn/' + c.arquivo + '")';
    $("#local-nome").textContent = c.nome || "";
    $("#traje-badge").textContent = c.externo ? "Externo · Casaco de pele" : "Castelo · Camisola";
  }

  function pintarPersonagem(quem, expressao, mostrar) {
    const camada = $("#personagem");
    const p = DADOS.personagens[quem];
    if (!mostrar || !p) { camada.style.display = "none"; camada.removeAttribute("src"); return; }
    const cen = DADOS.cenarios[fundoAtual] || { externo: false };
    const mapa = cen.externo ? p.spritesExterno : p.spritesInterno;
    const arquivo = mapa[expressao] || mapa.neutra;
    const caminho = "pic/kvn/" + arquivo;
    camada.onerror = () => {
      const fallback = "pic/kvn/" + mapa.neutra;
      if (camada.getAttribute("src") !== fallback) { camada.src = fallback; }
      else { camada.style.display = "none"; }
    };
    camada.src = caminho;
    camada.alt = p.nome + " — " + expressao + (cen.externo ? " (casaco de pele)" : " (camisola)");
    camada.style.display = "block";
  }

  function esconderEscolhas() {
    const lista = $("#opcoes");
    lista.innerHTML = "";
    lista.style.display = "none";
  }

  function mostrarTexto(nome, corpo, tipo) {
    esconderEscolhas();
    atualizarHUD();
    const caixa = $("#texto-caixa");
    const avancar = $("#avancar");
    caixa.className = "caixa" + (tipo === "sistema" ? " terminal" : "");
    $("#texto-nome").textContent = nome;
    const p = DADOS.personagens[tipo];
    $("#texto-nome").style.color = p && p.cor ? p.cor : "#e8e0c8";
    avancar.style.display = "none";
    const corpoEl = $("#texto-corpo");
    corpoEl.textContent = "";
    textoAtual = corpo;
    let i = 0;
    clearInterval(modoTexto);
    modoTexto = setInterval(() => {
      i += 3;
      corpoEl.textContent = corpo.slice(0, i);
      if (i >= corpo.length) {
        clearInterval(modoTexto);
        modoTexto = null;
        corpoEl.textContent = corpo;
        avancar.style.display = "inline-block";
      }
    }, 16);
  }

  function completarTexto() {
    if (!modoTexto) return false;
    clearInterval(modoTexto);
    modoTexto = null;
    $("#texto-corpo").textContent = textoAtual;
    $("#avancar").style.display = "inline-block";
    return true;
  }

  function mostrarEscolhas(avaliadas) {
    atualizarHUD();
    const lista = $("#opcoes");
    lista.innerHTML = "";
    $("#avancar").style.display = "none";
    avaliadas.forEach((item, idx) => {
      const btn = criar("button", "opcao-btn");
      btn.disabled = item.bloqueada;
      const num = idx < 9 ? (idx + 1) + ". " : "";
      const spanTxt = criar("span", "", num + item.op.texto);
      btn.appendChild(spanTxt);
      if (item.bloqueada && item.motivo) {
        btn.appendChild(criar("span", "opcao-motivo", item.motivo));
      }
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        REGRAS.escolher(S, item.op);
      });
      lista.appendChild(btn);
    });
    lista.style.display = "flex";
  }

  function finalizarTela(id) {
    esconderEscolhas();
    atualizarHUD();
    const d = DADOS.desfechos[id] || { titulo: "Fim", texto: "" };
    mostrarTexto("DESFECHO — " + d.titulo, d.texto, "sistema");
  }

  function salvar(slot) {
    if (!S) return;
    const chave = slot === "auto" ? CHAVE_AUTO : CHAVE_SAVE + slot;
    try { localStorage.setItem(chave, JSON.stringify(S)); } catch (e) {}
  }

  function carregar(chave) {
    try {
      const raw = localStorage.getItem(chave);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.versao !== DADOS.versao) return false;
      S = parsed;
      fecharSobreposicao();
      $("#tela-titulo").classList.remove("ativa");
      const cena = DADOS.cenas[S.cena];
      if (cena) {
        pintarCenario(cena.fundo);
        pintarPersonagem("carmilla", REGRAS.expressaoDaCena(S, cena), cena.personagem !== null);
      }
      S.passo = Math.max(0, S.passo - 1);
      REGRAS.avancar(S);
      return true;
    } catch (e) { return false; }
  }

  function abrirSobreposicao(id) {
    fecharSobreposicao();
    sobreposicaoAberta = id;
    $("#" + id).classList.add("ativa");
    if (id === "mapa") renderMapa();
    if (id === "mochila") renderMochila();
    if (id === "diario") renderDiario();
    if (id === "menu") renderMenu();
  }

  function fecharSobreposicao() {
    if (!sobreposicaoAberta) return;
    $("#" + sobreposicaoAberta).classList.remove("ativa");
    sobreposicaoAberta = null;
  }

  function renderMapa() {
    const el = $("#mapa-lista");
    el.innerHTML = "";
    Object.keys(DADOS.ambientes).forEach((id) => {
      const amb = DADOS.ambientes[id];
      const aberto = REGRAS.ambienteDesbloqueado(S, id);
      const linha = criar("div", "item-linha");
      const tag = id === S.local ? " (atual)" : aberto ? "" : " (fechado pela névoa)";
      linha.appendChild(criar("span", "", amb.nome + tag));
      el.appendChild(linha);
    });
  }

  function renderMochila() {
    const el = $("#mochila-lista");
    el.innerHTML = "";
    let algum = false;
    Object.keys(S.inventario).forEach((id) => {
      const qtd = S.inventario[id];
      if (!qtd) return;
      algum = true;
      const item = DADOS.itens[id];
      const linha = criar("div", "item-linha");
      linha.appendChild(criar("span", "", item.nome + " (x" + qtd + ") — " + item.descricao));
      if (item.uso) {
        const btn = criar("button", "botao pequeno", "Usar");
        btn.addEventListener("click", () => {
          const r = REGRAS.usarItem(S, id);
          if (r.ok) { atualizarHUD(); renderMochila(); }
          else { alert(r.motivo); }
        });
        linha.appendChild(btn);
      }
      el.appendChild(linha);
    });
    if (!algum) el.appendChild(criar("p", "aviso", "A mochila está vazia."));
  }

  function renderDiario() {
    const el = $("#diario-lista");
    el.innerHTML = "";
    if (!S.diario.length) { el.appendChild(criar("p", "aviso", "Nenhum registro ainda.")); return; }
    S.diario.forEach((d) => {
      el.appendChild(criar("div", "diario-linha", "Noite " + d.dia + " · " + d.texto));
    });
  }

  function renderMenu() {
    const el = $("#menu-saves");
    el.innerHTML = "";
    $("#menu-auto").textContent = localStorage.getItem(CHAVE_AUTO) ? "Autosave disponível." : "Sem autosave.";
    [0, 1, 2].forEach((slot) => {
      const chave = CHAVE_SAVE + slot;
      const existe = !!localStorage.getItem(chave);
      const linha = criar("div", "save-linha");
      linha.appendChild(criar("span", "", "Espaço " + (slot + 1) + (existe ? " (gravado)" : " (vazio)")));
      const bSave = criar("button", "botao pequeno", "Salvar");
      bSave.addEventListener("click", () => { salvar(slot); renderMenu(); });
      const bLoad = criar("button", "botao pequeno", "Carregar");
      bLoad.disabled = !existe;
      bLoad.addEventListener("click", () => carregar(chave));
      linha.appendChild(bSave);
      linha.appendChild(bLoad);
      el.appendChild(linha);
    });
  }

  REGRAS._out = {
    texto: mostrarTexto,
    escolha: (passo, avaliadas) => mostrarEscolhas(avaliadas),
    cena: (id, cena, exp, mostrar) => { pintarCenario(cena.fundo); pintarPersonagem("carmilla", exp, mostrar); },
    personagem: (quem, exp) => pintarPersonagem(quem, exp, true),
    terminal: finalizarTela,
    semFolegio: () => mostrarTexto("", "Sem fôlego suficiente nesta faixa. Encerre a faixa para avançar.", "narrador"),
    autoSave: () => salvar("auto"),
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem(CHAVE_AUTO)) {
      $("#btn-continuar").style.display = "inline-block";
      $("#btn-continuar").addEventListener("click", () => carregar(CHAVE_AUTO));
    }
    $("#btn-novo").addEventListener("click", () => {
      $("#tela-titulo").classList.remove("ativa");
      S = REGRAS.estadoNovo();
      REGRAS.iniciarPartida(S);
    });
    $("#avancar").addEventListener("click", (e) => {
      e.stopPropagation();
      if (!completarTexto() && S && !S.terminal) REGRAS.avancar(S);
    });
    $("#texto-caixa").addEventListener("click", () => {
      if ($("#opcoes").style.display === "flex") return;
      if (!completarTexto() && S && !S.terminal) REGRAS.avancar(S);
    });
    $("#btn-mapa").addEventListener("click", () => abrirSobreposicao("mapa"));
    $("#btn-mochila").addEventListener("click", () => abrirSobreposicao("mochila"));
    $("#btn-diario").addEventListener("click", () => abrirSobreposicao("diario"));
    $("#abrir-menu").addEventListener("click", () => abrirSobreposicao("menu"));
    $("#fechar-menu").addEventListener("click", fecharSobreposicao);
    $("#fechar-mapa").addEventListener("click", fecharSobreposicao);
    $("#fechar-mochila").addEventListener("click", fecharSobreposicao);
    $("#fechar-diario").addEventListener("click", fecharSobreposicao);

    document.addEventListener("keydown", (e) => {
      if ($("#tela-titulo").classList.contains("ativa")) return;
      if (e.key === "Escape") { sobreposicaoAberta ? fecharSobreposicao() : abrirSobreposicao("menu"); return; }
      if (sobreposicaoAberta) return;
      if (e.key >= "1" && e.key <= "9") {
        const botoes = $("#opcoes").querySelectorAll("button.opcao-btn");
        const alvo = botoes[Number(e.key) - 1];
        if (alvo) alvo.click();
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        if ($("#opcoes").style.display === "flex") return;
        e.preventDefault();
        if (!completarTexto() && S && !S.terminal) REGRAS.avancar(S);
      }
    });
  });
})();
