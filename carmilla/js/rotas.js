/* ============================================================================
   KARNSTEIN — TRINTA NOITES COM CARMILLA
   Prólogo na floresta, chegada ao castelo, decisão final e 6 desfechos.
   ============================================================================ */

(function () {
  const C = DADOS.cenas;

  C.abertura = {
    fundo: "floresta",
    nome: "Trilha Perdida na Floresta",
    expressao: "enigmatica",
    personagem: null,
    passos: [
      { narrador: "A chuva transformou a trilha de pinheiros em um corredor de lama e raízes. Seu celular morreu há duas horas — primeiro sem sinal, depois sem bateria — e o mapa dobrado no bolso do sobretudo virou papel úmido." },
      { narrador: "Qualquer pessoa sensata teria voltado para a estrada antes do cair da noite. Você seguiu adiante justamente porque o vale cheirava a pedra velha, musgo e séculos intactos. O gótico sempre paga caro pela própria curiosidade." },
      { narrador: "Quando a névoa se rasga por um instante entre as copas, torres escuras surgem sobre o rochedo: o castelo da família Karnstein, imóvel como uma gravura esquecida. Sob o arco de pedra, uma figura já espera você." },
      { narrador: "É uma jovem magra e muito pálida, de cabelos negros lisos e longos caindo sobre um casaco de pele escuro que quase toca a barra clara da camisola. Ela não segura guarda-chuva, nem parece sentir o frio.", expressao: "enigmatica" },
      { fala: "carmilla", expressao: "enigmatica", texto: "Poucos atravessam a floresta depois do crepúsculo sem rezar pelo caminho. Você parece menos assustado do que deveria — ou mais perdido do que admite." },
      { fala: "carmilla", expressao: "sorriso_sombrio", texto: "Entre antes que a chuva apague o resto do calor que traz no corpo. Em Karnstein, a névoa costuma decidir quando um hóspede pode ir embora." },
      {
        escolha: "Diante do portão de pedra, como você responde à anfitriã?",
        opcoes: [
          { texto: "Admitir que o lugar é exatamente o que você procurava", efeitos: { devocao: 4, flag: "encantado_chegada" }, vai: "chegada_castelo" },
          { texto: "Agradecer com ironia seca e perguntar se há lareira acesa", efeitos: { devocao: 3, flag: "ironia_chegada" }, vai: "chegada_castelo" },
          { texto: "Perguntar o que ela quis dizer com a névoa decidir a partida", efeitos: { devocao: 2, tensao: 2, flag: "cauteloso_chegada" }, vai: "chegada_castelo" },
        ],
      },
    ],
  };

  C.chegada_castelo = {
    fundo: "aposentos",
    nome: "Aposentos de Hóspedes",
    expressao: "neutra",
    passos: [
      { narrador: "O portão pesado fecha-se atrás de vocês com um som surdo de ferro antigo. Nos aposentos de hóspedes, um candelabro de prata já queima sobre a mesa de carvalho. Sem o casaco de pele, a camisola longa de Carmilla parece feita da mesma luz fria que entra pela janela gótica.", efeitos: { local: "aposentos" } },
      { fala: "carmilla", expressao: "neutra", texto: "Chame-me de Carmilla. O castelo tem poucas regras: não tente atravessar a floresta enquanto o nevoeiro cobrir o lago, e não espere que eu acorde sob o sol." },
      { fala: "carmilla", expressao: "enigmatica", texto: "Trinta noites até a lua fechar este ciclo. Tempo suficiente para descobrirmos se você suporta o silêncio da minha casa... ou se o silêncio decide ficar com você." },
      { narrador: "Ela deixa a porta encostada e se retira sem fazer ruído nas lajes. Da janela, você vê apenas névoa branca engolindo a estrada por onde veio. O ciclo começou." },
      { vai: "hub_aposentos", efeitos: { local: "aposentos" } },
    ],
  };

  C.carmilla_final_decisao = {
    fundo: "lago",
    nome: "Orla do Lago Sombrio, trigésimo amanhecer",
    expressao: "vulneravel",
    passos: [
      { narrador: "O eclipse lunar tingiu as águas do lago de carmim escuro. Pela primeira vez em trinta noites, a névoa recua da ponte de pedra. Do outro lado, tochas distantes anunciam que o vilarejo não esqueceu o que aconteceu." },
      { fala: "carmilla", expressao: "vulneravel", texto: "O ciclo terminou. O sol logo sobe além das árvores, e eu não vou pedir duas vezes. Diga o que escolheu fazer com o que construímos nestas trinta noites." },
      {
        escolha: "A decisão final é sua.",
        opcoes: [
          { texto: "Selar o pacto sob o eclipse e ficar com Carmilla", requer: { devocao: 80, tensaoAte: 40, flag: "preparo_final" }, vai: "carmilla_final_noite_eterna" },
          { texto: "Atravessar a ponte ao amanhecer prometendo voltar", requer: { devocao: 40, tensaoAte: 70, flag: "preparo_final" }, vai: "carmilla_final_promessa_lua" },
          { texto: "Ficar no castelo com ela, mesmo sem preparo nem saída", requer: { devocao: 60 }, vai: "carmilla_final_cativeiro" },
          { texto: "Romper o vínculo e fugir sozinho pela névoa", requer: { tensao: 60 }, vai: "carmilla_final_fuga" },
          { texto: "Correr ao encontro dos vigias para desviar o perigo de Karnstein", vai: "carmilla_final_sacrificio" },
        ],
      },
    ],
  };

  C.carmilla_final_noite_eterna = {
    fundo: "lago", nome: "Sob o Eclipse", expressao: "serena",
    passos: [
      { narrador: "Você segura o rosto frio dela entre as mãos. O casaco de pele guarda o cheiro de chuva, cera e pinheiros; o olhar dela perde, pela primeira vez em séculos, a pressa de quem espera ser abandonada." },
      { fala: "carmilla", expressao: "serena", texto: "Então a noite finalmente deixou de ser um quarto vazio. Venha comigo." },
      { desfecho: "noite_eterna" },
    ],
  };

  C.carmilla_final_promessa_lua = {
    fundo: "lago", nome: "Ponte do Amanhecer", expressao: "vulneravel",
    passos: [
      { narrador: "Você atravessa as pedras úmidas enquanto o horizonte clareia. Carmilla permanece sob a sombra das árvores, imóvel, guardando a promessa sem exigir juramentos." },
      { desfecho: "promessa_lua" },
    ],
  };

  C.carmilla_final_fuga = {
    fundo: "lago", nome: "Névoa Partida", expressao: "magoada",
    passos: [
      { narrador: "As palavras duras das últimas caçadas ecoam sobre a água parada. Você não olha para trás ao cruzar a ponte." },
      { desfecho: "fuga_nevoa" },
    ],
  };

  C.carmilla_final_cativeiro = {
    fundo: "aposentos", nome: "Cativeiro de Veludo", expressao: "languida",
    passos: [
      { narrador: "O eclipse se fecha e a névoa retorna devagar ao vale. Sem passagem nem voto concluído, o castelo recolhe os dois para mais um ciclo de silêncio." },
      { desfecho: "cativeiro_veludo" },
    ],
  };

  C.carmilla_final_sacrificio = {
    fundo: "floresta", nome: "Última Luz", expressao: "devastada",
    passos: [
      { narrador: "Você acende a lanterna e corre pela trilha oposta, atraindo os gritos e as tochas para longe do castelo antes que o sol alcance as torres." },
      { desfecho: "ultima_luz" },
    ],
  };
})();
