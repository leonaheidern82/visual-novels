/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Dados narrativos e de balanceamento (espelhando arquitetura BRVN v.2.0 / v3).
   ============================================================================ */

const DADOS = {
  titulo: "Karnstein — Trinta Noites com Carmilla",
  versao: "1.0",

  config: {
    dias: 30,
    faixas: ["Crepúsculo", "Meia-Noite", "Madrugada"],
    indiceNoite: 2,
    unidadesPorFaixa: 3,
    consumoPorNoite: { calor: 1, provisoes: 1 },
    custos: {
      mover: 1,
      explorar: 1,
      vasculhar: 1,
      cacar: 2,
      conversar: 2,
      confrontar: 3,
      descansar: 0,
    },
    noitesDePericia: [6, 12, 18, 24],
    xpPorPericia: [10, 25, 45, 70],
    reservasPorLocal: 3,
  },

  recursosIniciais: { calor: 6, provisoes: 6, vitalidade: 100, xp: 0 },

  rotulosRecurso: {
    calor: "Calor",
    provisoes: "Provisões",
    vitalidade: "Vitalidade",
    xp: "XP",
  },

  inventarioInicial: {
    pao_centeio: 1, vinho_antigo: 1, frutas_bosque: 0, caca_fria: 0,
    tonico_ferro: 1, bandagens_linho: 1, infusao_valeriana: 0, elixir_quente: 0, sais_aromaticos: 0,
    candelabro_prata: 1, planta_castelo: 0, chave_mestra: 0, espelho_bolso: 0,
    amuleto_ametista: 0, corda_canhamo: 0, capa_escura: 0, lenha_nobre: 0,
    chave_solar: 0, salvo_conduto: 0,
    miniatura_mircalla: 0, partitura_cravo: 0, leitor_darkwave: 1,
  },

  estagios: [
    { nivel: 1, minimo: 0, teto: 19, rotulo: "Hóspede" },
    { nivel: 2, minimo: 20, teto: 39, rotulo: "Confidente", minDia: 5, virada: "carmilla_virada2" },
    { nivel: 3, minimo: 40, teto: 59, rotulo: "Cúmplice Noturno", minDia: 11, virada: "carmilla_virada3" },
    { nivel: 4, minimo: 60, teto: 79, rotulo: "Amado", minDia: 18, virada: "carmilla_virada4" },
    { nivel: 5, minimo: 80, teto: 99, rotulo: "Eternidade", minDia: 25, virada: "carmilla_virada5" },
  ],

  vinculoPersonagens: ["carmilla"],

  tensaoFaixas: [
    { maximo: 15, rotulo: "Harmonia" },
    { maximo: 40, rotulo: "Suspeita" },
    { maximo: 70, rotulo: "Obsessão" },
    { maximo: 100, rotulo: "Ruptura" },
  ],

  estadosRotulo: {
    anemia: "Anemia",
    torpor: "Torpor",
    calafrio: "Calafrio",
  },

  pericias: {
    erudicao_oculta: { nome: "Erudição Oculta", desc: "Lê registros em latim e antecipa riscos arcanos." },
    botanica_noturna: { nome: "Botânica Noturna", desc: "Aumenta coleta na estufa e nos jardins." },
    alquimia: { nome: "Alquimia", desc: "Tônicos curam mais e impedem agravamento da anemia." },
    furtividade_urbana: { nome: "Furtividade Urbana", desc: "Reduz ganho de alerta e abre rotas seguras nas caçadas." },
    lucidez: { nome: "Lucidez", desc: "Protege contra torpor e rondas de vigias." },
    empatia_sombria: { nome: "Empatia Sombria", desc: "Desbloqueia respostas raras sobre a solidão de Carmilla." },
  },

  personagens: {
    narrador: { nome: "", cor: "#e8e0c8" },
    carmilla: {
      nome: "Carmilla",
      cor: "#f0b8c2",
      spritesInterno: {
        neutra: "carmilla_int_neutra.png",
        enigmatica: "carmilla_int_enigmatica.png",
        irritada: "carmilla_int_irritada.png",
        vulneravel: "carmilla_int_vulneravel.png",
        devastada: "carmilla_int_devastada.png",
        sorriso_sombrio: "carmilla_int_sorriso_sombrio.png",
        encantada: "carmilla_int_encantada.png",
        magoada: "carmilla_int_magoada.png",
        predadora: "carmilla_int_predadora.png",
        languida: "carmilla_int_languida.png",
        faminta: "carmilla_int_faminta.png",
        serena: "carmilla_int_serena.png",
      },
      spritesExterno: {
        neutra: "carmilla_ext_neutra.png",
        enigmatica: "carmilla_ext_enigmatica.png",
        irritada: "carmilla_ext_irritada.png",
        vulneravel: "carmilla_ext_vulneravel.png",
        devastada: "carmilla_ext_devastada.png",
        sorriso_sombrio: "carmilla_ext_sorriso_sombrio.png",
        encantada: "carmilla_ext_encantada.png",
        magoada: "carmilla_ext_magoada.png",
        predadora: "carmilla_ext_predadora.png",
        languida: "carmilla_ext_languida.png",
        faminta: "carmilla_ext_faminta.png",
        serena: "carmilla_ext_serena.png",
      },
    },
  },

  cenarios: {
    floresta:   { arquivo: "floresta.png",   nome: "Trilha Perdida na Floresta", externo: true },
    aposentos:  { arquivo: "aposentos.png",  nome: "Aposentos de Hóspedes",      externo: false },
    salao:      { arquivo: "salao.png",      nome: "Salão da Lareira",           externo: false },
    jardim:     { arquivo: "jardim.png",     nome: "Jardim de Espinheiros",      externo: true },
    lago:       { arquivo: "lago.png",       nome: "Orla do Lago Sombrio",       externo: true },
    estufa:     { arquivo: "estufa.png",     nome: "Estufa e Fonte Antiga",      externo: false },
    boticario:  { arquivo: "boticario.png",  nome: "Boticário Alquímico",        externo: false },
    biblioteca: { arquivo: "biblioteca.png", nome: "Biblioteca de Karnstein",    externo: false },
    taverna:    { arquivo: "taverna.png",    nome: "Taverna da Encruzilhada",    externo: true },
    vielas:     { arquivo: "vielas.png",     nome: "Vielas do Vilarejo",         externo: true },
    solar:      { arquivo: "solar.png",      nome: "Solar do Burgomestre",       externo: true },
  },

  cenas: {},

  desfechos: {
    noite_eterna: {
      titulo: "A Noite Eterna",
      texto: "Sob o eclipse lunar, o pacto de sangue se fecha sem hesitação. A névoa de Karnstein se abre não como prisão, mas como umbral para uma eternidade dividida a dois.",
    },
    promessa_lua: {
      titulo: "A Promessa da Lua",
      texto: "Você atravessa a ponte ao amanhecer preservando sua mortalidade. Carmilla observa da margem enevoada, certa de que as próximas estações trarão seus passos de volta.",
    },
    fuga_nevoa: {
      titulo: "Fuga pela Névoa",
      texto: "O desgaste das caçadas e a possessividade romperam o que havia nascido no castelo. Você escapa sozinho pela estrada da floresta enquanto Karnstein volta ao silêncio.",
    },
    cativeiro_veludo: {
      titulo: "Cativeiro de Veludo",
      texto: "O eclipse termina sem passagem aberta nem voto concluído. A névoa fecha o vale outra vez, e os dois permanecem na rotina melancólica do castelo por mais um ciclo.",
    },
    ultima_luz: {
      titulo: "A Última Luz",
      texto: "Diante da investida dos vigias no amanhecer, você desvia os perseguidores pela floresta para proteger o refúgio de Carmilla. O castelo sobrevive; a mata guarda o seu nome.",
    },
    sono_karnstein: {
      titulo: "O Sono de Karnstein",
      texto: "Os avisos vieram madrugada após madrugada. O corpo exaurido pelo frio, pela fome ou pelo sangue cedido sem medida finalmente cede, deixando Carmilla diante de mais um quarto vazio.",
    },
  },
};
