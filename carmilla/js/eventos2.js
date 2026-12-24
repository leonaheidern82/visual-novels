/* ============================================================================
 KARNSTEIN — TRINTA NOITES COM CARMILLA
 Baralho expandido do Vilarejo de Caça Noturna:
 - Taverna da Encruzilhada (Atos III–V)
 - Vielas do Vilarejo (Atos IV–V — garante acesso determinístico à chave_solar)
 - Solar do Burgomestre (Ato V — garante acesso determinístico ao salvo_conduto)

 Cada local possui eventos de `cacar` (acompanhar Carmilla na busca por vítimas
 com os 4 arquétipos de conduta: Cumplicidade, Contenção, Oferta de Sangue e
 Sabotagem), além de eventos de `explorar` e `vasculhar` para rotas furtivas
 ou éticas sem travas.
 ============================================================================ */

(function () {
 const C = DADOS.cenas;
 DADOS.eventos = DADOS.eventos || [];

 function ev(def, passos) {
 const amb = DADOS.ambientes[def.local];
 passos = passos.concat([{ vai: "hub_" + def.local }]);
 C[def.id] = {
 fundo: def.fundo || amb.fundo,
 nome: def.nome || amb.nome,
 expressao: def.expressao || "predadora",
 visual: def.visual,
 passos: passos,
 };
 DADOS.eventos.push({
 id: def.id,
 local: def.local,
 tipo: def.tipo || "cacar",
 atos: def.atos || [3, 4, 5],
 titulo: def.titulo,
 requer: def.requer,
 exigeFlags: def.exigeFlags,
 excluiFlags: def.excluiFlags,
 });
 }

 /* ================= TAVERNA DA ENCRUZILHADA (Atos III–V) ================ */

 ev({ id: "evt_caca_taverna_viajante", local: "taverna", tipo: "cacar", atos: [3, 4, 5], titulo: "O Viajante da Carruagem Atrasada", expressao: "predadora" }, [
 { narrador: "Um mensageiro solitário aguarda no pátio enevoado atrás da taverna enquanto o cocheiro bebe no balcão. Carmilla ajusta o casaco de pele escuro nas sombras e fixa o olhar em você antes de dar o primeiro passo." },
 { fala: "carmilla", expressao: "predadora", texto: "Ele não ouviu a névoa fechar. Diga-me o que vai fazer: fica comigo na sombra ou prefere bancar o anjo da guarda?" },
 { escolha: "Como você age durante a caçada na Taverna?", opcoes: [
 { texto: "Distrair o cocheiro na porta para dar cobertura a ela (Cumplicidade)", efeitos: { devocao: 6, provisoes: 2, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 { texto: "Acompanhá-la de perto e intervir antes que drene demais (Contenção)", efeitos: { devocao: 4, tensao: 2, provisoes: 1, sede: -1, flag: "saciada_hoje" } },
 { texto: "Puxá-la ao beco lateral e oferecer o próprio pulso (Oferta de Sangue)", efeitos: { devocao: 9, tensao: -3, vitalidade: -12, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Derrubar uma lanterna para assustar o viajante e fazê-lo fugir (Sabotagem)", efeitos: { devocao: -3, tensao: 10, alertaVilarejo: -1 } },
 { texto: "Retirar provisões da carruagem sem confronto", requer: { pericia: "furtividade_urbana" }, efeitos: { provisoes: 2, calor: 1, xp: 2, devocao: 3 } },
 ] },
 ]);

 ev({ id: "evt_caca_taverna_mercador", local: "taverna", tipo: "cacar", atos: [3, 4, 5], titulo: "O Mercador de Especiarias", expressao: "sorriso_sombrio" }, [
 { narrador: "Um mercador embriagado sai pelos fundos da taverna carregando uma sacola pesada de provisões e velas de cera fina. Carmilla desliza rente à parede de madeira úmida." },
 { fala: "carmilla", expressao: "sorriso_sombrio", texto: "Ele nem vai lembrar do meu rosto amanhã — só de uma dor de cabeça e de um sonho gelado. Vem comigo?" },
 { escolha: "Qual conduta você adota no pátio dos fundos?", opcoes: [
 { texto: "Bloquear a saída do beco e recolher as velas e carne defumada (Cumplicidade)", efeitos: { devocao: 6, caca_fria: 1, calor: 2, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 { texto: "Permitir apenas o mínimo e amparar o mercador até o banco (Contenção)", efeitos: { devocao: 4, tensao: 1, calor: 1, sede: -1, flag: "saciada_hoje" } },
 { texto: "Desviar Carmilla para o celeiro vazio e oferecer seu sangue", efeitos: { devocao: 8, tensao: -3, vitalidade: -11, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Chamar o estalajadeiro em voz alta para abortar a abordagem (Sabotagem)", efeitos: { devocao: -3, tensao: 9, alertaVilarejo: -1 } },
 ] },
 ]);

 ev({ id: "evt_taverna_rumores", local: "taverna", tipo: "explorar", atos: [3, 4, 5], titulo: "Conversas atrás da janela", expressao: "enigmatica" }, [
 { narrador: "Apoiado sob o beiral chuvoso, você escuta os fregueses lá dentro falarem em voz baixa sobre o médico do povoado, o toque de recolher nas vielas e as chaves extras guardadas na casa do escrivão." },
 { escolha: "Como você aproveita a informação?", opcoes: [
 { texto: "Memorizar os horários das rondas e anotar no diário", efeitos: { xp: 3, devocao: 2, flag: "sabe_escrivao" } },
 { texto: "Sussurrar a pista para Carmilla e rir do exagero das lendas deles", efeitos: { devocao: 5, xp: 2, flag: "sabe_escrivao" } },
 ] },
 ]);

 ev({ id: "evt_taverna_patio", local: "taverna", tipo: "vasculhar", atos: [3, 4, 5], titulo: "Despensa do cocheiro", expressao: "neutra" }, [
 { narrador: "Enquanto os cavalos bufam na névoa, você encontra um caixote destrancado sob a lona da carruagem com carne defumada, pão e velas secas." },
 { escolha: "O que você retira do caixote?", opcoes: [
 { texto: "Levar provisões e velas discretamente", efeitos: { provisoes: 2, calor: 2, xp: 1 } },
 { texto: "Levar a carne defumada e deixar uma moeda antiga no lugar", efeitos: { caca_fria: 1, devocao: 2, xp: 2 } },
 ] },
 ]);

 /* ================= VIELAS DO VILAREJO (Atos IV–V) ====================== */

 ev({ id: "evt_caca_vielas_escrivao", local: "vielas", tipo: "cacar", atos: [4, 5], titulo: "Ronda dos Lampiões e a Casa do Escrivão", expressao: "predadora" }, [
 { narrador: "O vilarejo decretou toque de recolher. Carmilla acompanha um vulto próximo à casa do escrivão — onde repousam cópias da chave do Solar — quando dois vigias com lampiões dobram a esquina." },
 { escolha: "Os passos dos vigias se aproximam. O que você faz?", opcoes: [
 { texto: "Conduzir os vigias para o beco oposto enquanto ela conclui a caçada e pega a chave", efeitos: { devocao: 6, tensao: 2, chave_solar: 1, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje", flag2: "chave_solar" } },
 { texto: "Escalar o muro lateral para pegar a chave sem sangue", requer: { corda_canhamo: 1 }, efeitos: { chave_solar: 1, xp: 3, devocao: 4, tensao: 1, flag: "chave_solar" } },
 { texto: "Interromper a abordagem para proteger a casa e recuar de mãos vazias", efeitos: { tensao: 8, devocao: -2, alertaVilarejo: -1 } },
 { texto: "Conter Carmilla sob a arcada e oferecer sangue enquanto a ronda passa", efeitos: { devocao: 10, tensao: -4, vitalidade: -14, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 ] },
 ]);

 ev({ id: "evt_caca_vielas_boticario_vila", local: "vielas", tipo: "cacar", atos: [4, 5], titulo: "O Aprendiz do Médico", expressao: "predadora" }, [
 { narrador: "Numa viela estreita iluminada por um único lampião a óleo, o aprendiz do médico retorna apressado com uma maleta de vidro cheia de tônicos e elixires. Carmilla encurta a distância sem produzir som no paralelepípedo molhado." },
 { fala: "carmilla", expressao: "predadora", texto: "Ele carrega remédios que manteriam você de pé até o eclipse — e o sangue dele corre quente de medo." },
 { escolha: "O que você decide na viela?", opcoes: [
 { texto: "Cercar a saída para que ela se alimente e recolha a maleta médica (Cumplicidade)", efeitos: { devocao: 6, tonico_ferro: 2, elixir_quente: 1, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 { texto: "Impedir que ela o fira gravemente e pegar apenas um frasco caído (Contenção)", efeitos: { devocao: 4, tensao: 2, tonico_ferro: 1, sede: -1, flag: "saciada_hoje" } },
 { texto: "Segurar o casaco dela, poupar o rapaz e oferecer seu pulso na sombra", efeitos: { devocao: 9, tensao: -3, vitalidade: -12, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Chutar uma lata para alertar o aprendiz e fazê-lo correr (Sabotagem)", efeitos: { devocao: -3, tensao: 9, alertaVilarejo: -1 } },
 ] },
 ]);

 ev({ id: "evt_vielas_chave_furtiva", local: "vielas", tipo: "vasculhar", atos: [4, 5], titulo: "Escritório do Escrivão sob toque de recolher", expressao: "enigmatica", excluiFlags: ["chave_solar"] }, [
 { narrador: "A janela lateral da casa do escrivão está apenas encostada por causa do calor do fogão lá dentro. Sobre a escrivaninha brilha a chave de ferro marcada com o brasão do Solar do Burgomestre." },
 { escolha: "Como você recupera a chave do Solar?", opcoes: [
 { texto: "Usar a chave mestra ou furtividade urbana para entrar e sair sem alarde", requer: { pericia: "furtividade_urbana" }, efeitos: { chave_solar: 1, xp: 3, devocao: 4, flag: "chave_solar" } },
 { texto: "Aguardar a troca da ronda com paciência e alcançar a chave pela janela", efeitos: { chave_solar: 1, xp: 2, flag: "chave_solar" } },
 { texto: "Aproveitar para levar também suprimentos da despensa", efeitos: { chave_solar: 1, provisoes: 2, alertaVilarejo: 1, flag: "chave_solar" } },
 ] },
 ]);

 ev({ id: "evt_vielas_ronda", local: "vielas", tipo: "explorar", atos: [4, 5], titulo: "Cartazes de alerta na praça", expressao: "irritada" }, [
 { narrador: "Na fonte seca da praça, um quadro de avisos anuncia patrulhas reforçadas até a lua cheia do trigésimo dia. O médico do vilarejo promete recompensa por qualquer pista sobre o castelo abandonado." },
 { escolha: "O que você faz diante do quadro?", opcoes: [
 { texto: "Arrancar os cartazes e apagar as pistas que apontam para o lago", efeitos: { devocao: 5, alertaVilarejo: -1, xp: 2 } },
 { texto: "Anotar os pontos fracos da patrulha para chegar ao Solar sem confronto", efeitos: { xp: 3, devocao: 3 } },
 ] },
 ]);

 /* ================= SOLAR DO BURGOMESTRE (Ato V) ======================== */

 ev({ id: "evt_caca_solar_cocheira", local: "solar", tipo: "cacar", atos: [5], titulo: "O Velório Silencioso e a Cocheira", expressao: "predadora" }, [
 { narrador: "Convidados de luto se recolhem no salão iluminado do Solar. Na cocheira aos fundos estão o salvo-conduto e os cavalos. Carmilla sente cheiro de sangue novo e de aço sob o mesmo teto." },
 { escolha: "Como vocês agem no Solar do Burgomestre?", opcoes: [
 { texto: "Usar o pânico de uma breve investida no jardim para tomar o salvo-conduto", efeitos: { salvo_conduto: 1, devocao: 7, calor: 2, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje", flag2: "preparo_final" } },
 { texto: "Usar a chave mestra para obter o salvo-conduto sem baixas", requer: { chave_mestra: 1 }, efeitos: { salvo_conduto: 1, xp: 3, devocao: 5, tensao: -2, flag: "preparo_final" } },
 { texto: "Enfrentar Carmilla quando ela mira o médico do vilarejo", efeitos: { tensao: 12, devocao: -3, flag: "poupou_medico" } },
 { texto: "Oferecer o sangue do pacto sob as árvores e selar o voto", requer: { devocao: 60 }, efeitos: { devocao: 10, tensao: -5, vitalidade: -10, sede: -3, salvo_conduto: 1, flag: "saciada_hoje", flag2: "preparo_final" } },
 ] },
 ]);

 ev({ id: "evt_caca_solar_sentinela", local: "solar", tipo: "cacar", atos: [5], titulo: "O Sentinela do Portão de Ferro", expressao: "predadora" }, [
 { narrador: "Um sentinela solitário aquece as mãos junto a um braseiro atrás do muro de pedra do Solar. O casaco de pele de Carmilla mal faz som contra a hera molhada." },
 { fala: "carmilla", expressao: "predadora", texto: "Ele carrega aço e um frasco de água benta no cinto. Ainda assim, dorme de olhos abertos. O que fazemos?" },
 { escolha: "Sua decisão junto ao portão:", opcoes: [
 { texto: "Atraí-lo para longe do braseiro para que ela o domine rapidamente (Cumplicidade)", efeitos: { devocao: 6, calor: 2, provisoes: 2, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 { texto: "Garantir que ele apenas perca os sentidos sem risco de morte (Contenção)", efeitos: { devocao: 4, tensao: 1, calor: 1, sede: -1, flag: "saciada_hoje" } },
 { texto: "Recuar para o jardim escuro e oferecer seu próprio sangue", efeitos: { devocao: 8, tensao: -3, vitalidade: -12, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Fazer barulho no portão para afastar Carmilla antes do ataque (Sabotagem)", efeitos: { devocao: -3, tensao: 10, alertaVilarejo: -1 } },
 ] },
 ]);

 ev({ id: "evt_solar_arquivo", local: "solar", tipo: "vasculhar", atos: [5], titulo: "Arquivo e selo da cocheira", expressao: "enigmatica", excluiFlags: ["preparo_final"] }, [
 { narrador: "Na antessala vazia da cocheira, a caixa de latão do burgomestre guarda formulários timbrados de salvo-conduto e provisões preparadas para viagem longa." },
 { escolha: "Como você age no arquivo?", opcoes: [
 { texto: "Preencher o salvo-conduto com precisão e preparar a saída da ponte", efeitos: { salvo_conduto: 1, provisoes: 2, xp: 3, flag: "preparo_final" } },
 { texto: "Usar erudição oculta para destruir também os mapas que apontam para Karnstein", requer: { pericia: "erudicao_oculta" }, efeitos: { salvo_conduto: 1, devocao: 6, alertaVilarejo: -2, xp: 3, flag: "preparo_final" } },
 ] },
 ]);

 ev({ id: "evt_solar_jardins", local: "solar", tipo: "explorar", atos: [5], titulo: "Preparativos dos caçadores", expressao: "devastada" }, [
 { narrador: "Pela janela iluminada da sala de armas, você vê estacas de freixo, lanternas de óleo e mapas da ponte do lago abertos sobre uma mesa comprida. O ataque ao castelo está marcado para o trigésimo amanhecer." },
 { fala: "carmilla", expressao: "devastada", texto: "Sempre termina assim quando fico tempo demais no mesmo vale. Mas desta vez eu não vou enfrentá-los de mãos vazias." },
 { escolha: "O que você faz diante da cena?", opcoes: [
 { texto: "Segurar a mão dela e prometer que vocês sairão na frente no eclipse", efeitos: { devocao: 7, tensao: -2, xp: 3 } },
 { texto: "Memorizar a rota deles para ganhar vantagem no trigésimo dia", efeitos: { xp: 4, devocao: 3 } },
 ] },
 ]);

 /* ================= CAÇADA RECORRENTE (FALLBACK) ======================== */

 C.evt_caca_padrao = {
 fundo: "taverna",
 nome: "Caçada na Névoa",
 expressao: "predadora",
 passos: [
 { narrador: "A névoa encobre as lanternas do vilarejo. Carmilla puxa a gola do casaco de pele escuro, avista uma silhueta retardatária na esquina e aguarda o seu sinal." },
 { escolha: "Qual conduta você adota nesta noite?", opcoes: [
 { texto: "Dar cobertura silenciosa nas sombras (Cumplicidade)", efeitos: { devocao: 4, provisoes: 1, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 { texto: "Limitar a drenagem para poupar o morador (Contenção)", efeitos: { devocao: 3, tensao: 1, sede: -1, flag: "saciada_hoje" } },
 { texto: "Oferecer seu próprio sangue no abrigo do muro", efeitos: { devocao: 6, tensao: -2, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Interromper a caçada e recuar para o castelo", efeitos: { tensao: 6, devocao: -2, alertaVilarejo: -1 } },
 ] },
 { vaiHub: true },
 ],
 };
})();
