/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Cenas automáticas de virada de estágio de Devoção (Níveis 2 a 5).
   ============================================================================ */

(function () {
  const C = DADOS.cenas;

  C.carmilla_virada2 = {
    fundo: "salao", nome: "Salão da Lareira", expressao: "encantada",
    passos: [
      { narrador: "Ela para diante do seu leitor portátil pousado sobre o aparador, observando os fones com curiosidade genuína." },
      { fala: "carmilla", expressao: "encantada", texto: "Música feita para quem gosta do escuro. Talvez você não pertença tanto ao lado de fora quanto pensa." },
      { escolha: "Como você responde?", opcoes: [
        { texto: "Dividir um dos fones com ela em silêncio", efeitos: { devocao: 6 } },
        { texto: "Sorrir e dizer que ainda há muito para mostrar", efeitos: { devocao: 3 } },
      ] },
    ],
  };

  C.carmilla_virada3 = {
    fundo: "biblioteca", nome: "Biblioteca de Karnstein", expressao: "vulneravel",
    passos: [
      { narrador: "Os dedos pálidos dela tocam a moldura do retrato antigo sem recuar." },
      { fala: "carmilla", expressao: "vulneravel", texto: "Mircalla. Millarca. Carmilla. Mudar as letras nunca mudou o peso de ficar sozinha. Com você, pela primeira vez, não preciso fingir outro nome." },
      { escolha: "O que você faz?", opcoes: [
        { texto: "Dizer que o nome verdadeiro dela está seguro com você", efeitos: { devocao: 8 } },
        { texto: "Apenas permanecer ao lado dela diante do quadro", efeitos: { devocao: 4 } },
      ] },
    ],
  };

  C.carmilla_virada4 = {
    fundo: "aposentos", nome: "Aposentos de Hóspedes", expressao: "serena",
    passos: [
      { narrador: "Ela encosta a testa fria no seu ombro, sem a altivez estudada das primeiras noites." },
      { fala: "carmilla", expressao: "serena", texto: "Eu me acostumei a amar apenas o que passa depressa. Você me obriga a desejar o que fica." },
    ],
  };

  C.carmilla_virada5 = {
    fundo: "lago", nome: "Orla do Lago Sombrio", expressao: "serena",
    passos: [
      { narrador: "Sob o luar cheio, o casaco de pele escuro se abre apenas o bastante para que a mão fria dela alcance a sua." },
      { fala: "carmilla", expressao: "serena", texto: "Não importa o que o trigésimo amanhecer traga. Você já faz parte desta casa — e de mim." },
    ],
  };
})();
