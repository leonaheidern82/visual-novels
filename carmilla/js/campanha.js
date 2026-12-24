/* ============================================================================
 KARNSTEIN — TRINTA NOITES COM CARMILLA
 Agenda das âncoras dos cinco atos, cena compartilhada de perícia e
 madrugadas guiadas 01 a 15 (Atos I, II e início do Ato III).

 Padrão autoral (compatível com regras.js):
 - DADOS.agenda mapeia "noite-faixa" (0 = Crepúsculo, 1 = Meia-Noite).
 - DADOS.noites mapeia noite (1..30) -> cena de madrugada guiada.
 - Madrugadas 01 a 15 seguem o formato de duas decisões:
 1) Abertura atmosférica (fixa local) + fala de Carmilla (porEstagio)
 2) Primeira decisão (sem fimFaixa/vai)
 3) Narração reativa (porTensao: 0..3) + réplica de Carmilla
 4) Segunda decisão que encerra a faixa (sempre com opção segura)
 - Nas madrugadas 6 e 12 (e 18/24 em noites2.js), a cena de perícia
 compartilhada permite escolher uma habilidade se houver XP suficiente.
 ============================================================================ */

(function () {
 const C = DADOS.cenas;

 /* ================= AGENDA DOS CINCO ATOS =============================== */

 DADOS.agenda = {
 "1-0": "abertura",
 "3-0": "carmilla_ato1_meio",
 "6-0": "carmilla_ato1_fim",
 "8-0": "carmilla_ato2_meio",
 "12-0": "carmilla_ato2_fim",
 "14-0": "carmilla_ato3_meio",
 "18-0": "carmilla_ato3_fim",
 "20-0": "carmilla_ato4_meio",
 "24-0": "carmilla_ato4_fim",
 "26-0": "carmilla_ato5_meio",
 "30-0": "carmilla_n30_crepusculo",
 "30-1": "carmilla_n30_meianoite",
 };

 DADOS.noites = {};
 for (let d = 1; d <= 30; d++) {
 if (d <= 15) {
 DADOS.noites[String(d)] = "carmilla_noite_" + String(d).padStart(2, "0");
 } else if (d === 30) {
 DADOS.noites[String(d)] = "carmilla_n30_madrugada";
 } else {
 // Será sobrescrito por noites2.js quando carregado; mantém fallback seguro
 DADOS.noites[String(d)] = "carmilla_noite_padrao";
 }
 }

 /* ================= CENA COMPARTILHADA DE PERÍCIA ======================= */
 /* Acionada ao fim das madrugadas 6, 12, 18 e 24 antes de fechar a faixa. */

 C.carmilla_pericia_escolha = {
 fundo: "aposentos",
 nome: "Reflexão da Madrugada — Perícia",
 expressao: "enigmatica",
 passos: [
 { narrador: "Antes que o primeiro clarão cinzento toque as janelas góticas, você passa a limpo tudo o que aprendeu entre as pedras de Karnstein e a névoa do vale. O corpo e o olhar já não são os mesmos de quando a chuva trouxe você até aqui." },
 {
 escolha: "Se tiver experiência acumulada (XP), escolha uma perícia para consolidar:",
 opcoes: [
 { texto: "Erudição Oculta — ler latim antigo e antecipar riscos (10 XP)", requer: { xp: 10, semPericia: "erudicao_oculta" }, efeitos: { xp: -10, pericia: "erudicao_oculta" }, fimFaixa: true },
 { texto: "Botânica Noturna — ampliar coletas na estufa e nos jardins (10 XP)", requer: { xp: 10, semPericia: "botanica_noturna" }, efeitos: { xp: -10, pericia: "botanica_noturna" }, fimFaixa: true },
 { texto: "Alquimia — potencializar tônicos e conter a anemia (10 XP)", requer: { xp: 10, semPericia: "alquimia" }, efeitos: { xp: -10, pericia: "alquimia" }, fimFaixa: true },
 { texto: "Furtividade Urbana — reduzir alerta e abrir rotas nas caçadas (10 XP)", requer: { xp: 10, semPericia: "furtividade_urbana" }, efeitos: { xp: -10, pericia: "furtividade_urbana" }, fimFaixa: true },
 { texto: "Lucidez — resistir ao torpor e antecipar vigias (10 XP)", requer: { xp: 10, semPericia: "lucidez" }, efeitos: { xp: -10, pericia: "lucidez" }, fimFaixa: true },
 { texto: "Empatia Sombria — abrir confissões raras de Carmilla (10 XP)", requer: { xp: 10, semPericia: "empatia_sombria" }, efeitos: { xp: -10, pericia: "empatia_sombria" }, fimFaixa: true },
 { texto: "Guardar o que aprendeu e dormir até o crepúsculo", fimFaixa: true },
 ],
 },
 ],
 };

 /* ================= ÂNCORAS DOS CINCO ATOS ============================== */

 /* --- ATO I: ABRIGO (Noites 1–6) --- */

 C.carmilla_ato1_meio = {
 fundo: "jardim",
 nome: "Jardim de Espinheiros, terceira noite",
 expressao: "enigmatica",
 passos: [
 { narrador: "No terceiro crepúsculo, você tenta seguir a trilha de volta pela lateral do jardim. Cem passos além do muro de pedra, a névoa deixa de ser clima e vira parede: branca, densa, sem vento e sem horizonte. Os pinheiros parecem girar sobre o mesmo eixo até devolver você ao portão.", efeitos: { local: "jardim" } },
 { narrador: "Carmilla espera junto à estátua tomada de musgo, os cabelos negros lisos pousando sobre a gola alta do casaco de pele escuro. Ela não parece surpresa por vê-lo regressar." },
 { fala: "carmilla", expressao: "sorriso_sombrio", texto: "Eu avisei que a floresta tem memória curta para estranhos e longa demais para esta casa. Você tentou mesmo sair, ou só queria confirmar que o aviso não era teatral?" },
 {
 escolha: "Como você encara o isolamento do castelo?",
 opcoes: [
 { texto: "Admitir que, se for para ficar preso em algum lugar, Karnstein é uma ótima escolha", efeitos: { devocao: 6, flag: "aceitou_abrigo" } },
 { texto: "Propor um acordo prático: dividir o cuidado do castelo até a névoa baixar", efeitos: { devocao: 5, xp: 2, flag: "acordo_pratico" } },
 { texto: "Dizer que não gosta de portas fechadas sem explicação", efeitos: { tensao: 4, devocao: 1, flag: "rejeitou_isolamento" } },
 ],
 },
 { fala: "carmilla", expressao: "enigmatica", texto: "Um acordo, então. Você cuida do fogo e dos seus livros; eu cuido para que a noite não o devore antes da hora." },
 { vai: "hub_jardim", efeitos: { local: "jardim" } },
 ],
 };

 C.carmilla_ato1_fim = {
 fundo: "lago",
 nome: "Orla do Lago Sombrio, sexta noite",
 expressao: "neutra",
 passos: [
 { narrador: "A ponte de pedra sobre o lago tem dois arcos partidos rente à água negra. Do outro lado, sob a névoa baixa, pequenos pontos âmbar denunciam telhados e lanternas de um vilarejo distante.", efeitos: { local: "lago" } },
 { narrador: "Você nota pegadas finas na lama úmida da margem — indo em direção à água, nunca voltando — e percebe que o casaco de pele de Carmilla traz respingos frios na barra, embora ela afirme não ter saído do salão." },
 { fala: "carmilla", expressao: "enigmatica", texto: "Seis noites e você ainda olha para as luzes do vilarejo como quem sente falta do barulho dos vivos. Lá embaixo as pessoas dormem cedo e temem tudo o que não cabe num sermão." },
 {
 escolha: "O que você diz à beira do lago?",
 opcoes: [
 { texto: "Perguntar com calma se ela atravessa a margem depois da meia-noite", efeitos: { devocao: 4, tensao: 2, flag: "notou_saidas" } },
 { texto: "Dizer que as luzes do vilarejo parecem mais distantes do que este castelo", requer: { devocao: 15 }, efeitos: { devocao: 7, flag: "preferiu_castelo" } },
 { texto: "Observar a ponte em silêncio e guardar a pista no diário", efeitos: { xp: 3, devocao: 2 } },
 ],
 },
 { narrador: "O vento gira sobre o lago e apaga o reflexo das lanternas distantes. Faltam vinte e quatro noites para a lua fechar o ciclo." },
 { vai: "hub_lago", efeitos: { local: "lago" } },
 ],
 };

 /* --- ATO II: FASCÍNIO (Noites 7–12) --- */

 C.carmilla_ato2_meio = {
 fundo: "boticario",
 nome: "Boticário Alquímico, oitava noite",
 expressao: "vulneravel",
 passos: [
 { narrador: "A porta do antigo boticário cede finalmente quando você força a ferragem enferrujada. O cheiro de cravo, ferro e ervas secas invade o corredor. Nas prateleiras, rótulos em latim listam remédios para febre noturna e fraqueza do sangue.", efeitos: { local: "boticario" } },
 { narrador: "Carmilla para no batente, vestindo a camisola clara. Ela não cruza o umbral de imediato; seus olhos percorrem os frascos escuros com uma melancolia antiga." },
 { fala: "carmilla", expressao: "vulneravel", texto: "Os médicos da minha época acreditavam que toda palidez se curava com ferro e oração. Guarde o que achar útil aí dentro. O frio deste castelo costuma cobrar caro de quem ainda tem sangue quente." },
 {
 escolha: "Como você responde à advertência dela?",
 opcoes: [
 { texto: "Dizer que vai cuidar de si mesmo para não deixá-la sozinha outra vez", efeitos: { devocao: 6, tonico_ferro: 1 } },
 { texto: "Brincar que seu estilo gótico já combina com a palidez do lugar", efeitos: { devocao: 5, tensao: -2, tonico_ferro: 1 } },
 { texto: "Perguntar por que os cadernos do boticário citam marcas no pescoço", efeitos: { tensao: 4, xp: 3, flag: "leu_caderno_medico" } },
 ],
 },
 { narrador: "Você acomoda um frasco de tônico na mochila. A rotina entre vocês ganhou um ritmo íntimo e silencioso — e um fundo de segredo que não cabe mais sob o tapete." },
 { vai: "hub_boticario", efeitos: { local: "boticario" } },
 ],
 };

 C.carmilla_ato2_fim = {
 fundo: "biblioteca",
 nome: "Biblioteca de Karnstein, décima segunda noite",
 expressao: "vulneravel",
 passos: [
 { narrador: "Na parede mais alta da biblioteca, atrás de uma cortina de veludo poeirento, repousa um retrato a óleo de 1698. A inscrição dourada na base lê-se com clareza: Mircalla, Condessa de Karnstein. O rosto magro, os cabelos negros lisos e os olhos escuros são exatamente os de Carmilla.", efeitos: { local: "biblioteca" } },
 { narrador: "Ela entra sem que você ouça seus passos. Em vez de negar, encosta a mão pálida na escrivaninha e olha primeiro para o quadro, depois para você." },
 { fala: "carmilla", expressao: "enigmatica", texto: "Mircalla. Millarca. Carmilla. As mesmas letras reorganizadas para atravessar séculos sem cansar os ouvidos dos mortais. Você já desconfiava, não é?" },
 { fala: "carmilla", expressao: "vulneravel", texto: "Amanhã à noite a névoa abre um atalho até a taverna da encruzilhada. Se quiser saber o que eu realmente sou quando saio deste castelo, venha comigo. Não vou esconder mais nada." },
 {
 escolha: "Diante da revelação na biblioteca, o que você decide?",
 opcoes: [
 { texto: "Aceitar acompanhá-la ao vilarejo — você quer conhecê-la por inteiro", efeitos: { devocao: 8, flag: "aceitou_verdade", miniatura_mircalla: 1 } },
 { texto: "Dizer que vai acompanhá-la, mas que não abrirá mão dos próprios limites", efeitos: { devocao: 5, tensao: 2, flag: "limites_claros", miniatura_mircalla: 1 } },
 { texto: "Recuar um passo e pedir tempo para digerir o que acaba de ver", efeitos: { tensao: 5, devocao: 1, flag: "hesitou_verdade" } },
 ],
 },
 { narrador: "A vela estala no candelabro. Doze noites ficaram para trás; a partir de amanhã, o vilarejo passa a fazer parte da história de vocês dois." },
 { vai: "hub_biblioteca", efeitos: { local: "biblioteca" } },
 ],
 };

 /* --- ATO III: CAÇADA E REVELAÇÃO (Noites 13–18) --- */

 C.carmilla_ato3_meio = {
 fundo: "taverna",
 nome: "Taverna da Encruzilhada, décima quarta noite",
 expressao: "predadora",
 passos: [
 { narrador: "A travessia pela margem baixa do lago leva menos tempo do que você imaginava. Diante da Taverna da Encruzilhada, uma lanterna de ferro oscila no vento úmido. O cheiro de cerveja azeda, lama e cavalos cansados contrasta com o perfume frio de Carmilla.", efeitos: { local: "taverna" } },
 { narrador: "No casaco de pele escuro, ela parece parte da própria sombra do telhado. Quando um viajante solitário sai para conferir as rédeas no pátio, o corpo dela enrijece com uma precisão silenciosa." },
 { fala: "carmilla", expressao: "predadora", texto: "É assim que sobrevivo há trezentos anos. Sem poesia, sem romance de livro barato. Agora que está aqui comigo, decida o que faz com essa verdade." },
 {
 escolha: "Na primeira caçada lado a lado, qual postura você assume?",
 opcoes: [
 { texto: "Vigiar a porta da taverna para que ninguém interrompa (Cumplicidade)", efeitos: { devocao: 6, provisoes: 2, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 { texto: "Segurar o braço dela no instante certo para que o viajante sobreviva (Contenção)", efeitos: { devocao: 4, tensao: 2, sede: -1, flag: "saciada_hoje" } },
 { texto: "Puxá-la para trás da cocheira e oferecer seu próprio pulso (Oferta)", efeitos: { devocao: 9, tensao: -3, vitalidade: -12, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Bater a porta do pátio para alertar o viajante e encerrar a caçada (Sabotagem)", efeitos: { devocao: -3, tensao: 9, alertaVilarejo: -1 } },
 ],
 },
 { narrador: "A névoa engole o pátio de volta. O caminho para a Taverna está aberto sempre que a sede de Carmilla — ou a necessidade de provisões — conduzir vocês até aqui." },
 { vai: "hub_taverna", efeitos: { local: "taverna" } },
 ],
 };

 C.carmilla_ato3_fim = {
 fundo: "lago",
 nome: "Orla do Lago Sombrio, décima oitava noite",
 expressao: "vulneravel",
 passos: [
 { narrador: "Dezoito noites. O luar ilumina a superfície imóvel do lago como uma lâmina de prata. Vocês se sentam sobre as pedras úmidas da margem, longe das janelas do castelo e das lanternas do vilarejo.", efeitos: { local: "lago" } },
 { fala: "carmilla", expressao: "vulneravel", texto: "Sabe qual é o verdadeiro castigo de não envelhecer? Não é o sangue. É ver todos os rostos que você amou virarem datas em pedra, enquanto você continua igual no espelho que não a reflete." },
 {
 escolha: "Como você responde à confissão dela?",
 opcoes: [
 { texto: "Segurar a mão fria dela e dizer que você não tem medo de ficar", requer: { devocao: 55 }, efeitos: { devocao: 8, tensao: -3, flag: "promessa_lago" } },
 { texto: "Dizer que a solidão dela terminou na noite em que você se perdeu na floresta", efeitos: { devocao: 6 } },
 { texto: "Lembrá-la de que o vilarejo começou a notar o que acontece nas sombras", efeitos: { tensao: 3, xp: 2, devocao: 2 } },
 ],
 },
 { narrador: "Do outro lado da água, sinos distantes tocam fora de hora. Alguém no povoado decidiu acender fogueiras nas esquinas." },
 { vai: "hub_lago", efeitos: { local: "lago" } },
 ],
 };

 /* --- ATO IV: SEDE E VIGILÂNCIA (Noites 19–24) --- */

 C.carmilla_ato4_meio = {
 fundo: "vielas",
 nome: "Vielas do Vilarejo, vigésima noite",
 expressao: "predadora",
 passos: [
 { narrador: "As vielas de paralelepípedo estão quase desertas. Ramos de alho seco pendem das aldravas e duas rondas de homens com lampiões cruzam a praça principal murmurando sobre a 'febre pálida'.", efeitos: { local: "vielas" } },
 { fala: "carmilla", expressao: "irritada", texto: "Eles sempre encontram um nome piedoso para o medo. O burgomestre trancou os arquivos e os cavalos no Solar — e o escrivão destas vielas carrega a chave reserva." },
 {
 escolha: "Diante do toque de recolher nas vielas, o que você propõe?",
 opcoes: [
 { texto: "Mapear as rondas juntos para caçar com precisão e achar a chave do Solar", efeitos: { devocao: 5, xp: 3, flag: "plano_vielas" } },
 { texto: "Pedir que ela reduza as caçadas no vilarejo enquanto a vigilância aumenta", efeitos: { tensao: 4, devocao: 2, alertaVilarejo: -1 } },
 { texto: "Oferecer seu sangue com mais frequência para mantê-la longe das rondas", efeitos: { devocao: 8, tensao: -4, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 ],
 },
 { narrador: "Um lampião varre a esquina. Vocês se recolhem na sombra das arcadas de pedra enquanto os passos passam a dois metros de distância." },
 { vai: "hub_vielas", efeitos: { local: "vielas" } },
 ],
 };

 C.carmilla_ato4_fim = {
 fundo: "vielas",
 nome: "Vielas do Vilarejo, vigésima quarta noite",
 expressao: "irritada",
 passos: [
 { narrador: "A seis noites do eclipse, a tensão no povoado transborda. Num beco fechado, uma moradora atrasada deixa cair a cesta de pães e recua contra o muro ao reconhecer a silhueta pálida sob o casaco de pele.", efeitos: { local: "vielas" } },
 { fala: "carmilla", expressao: "predadora", texto: "Se ela gritar, o vilarejo inteiro sobe até o lago com tochas antes do amanhecer. Decida agora de que lado você está." },
 {
 escolha: "O beco espera sua decisão:",
 opcoes: [
 { texto: "Interpor-se entre elas e mandar a moradora correr sem olhar para trás", efeitos: { tensao: 12, devocao: -3, alertaVilarejo: 1, flag: "impediu_beco" } },
 { texto: "Acalmar a mulher com voz firme enquanto Carmilla desaparece na névoa", efeitos: { devocao: 5, tensao: 3, xp: 2, flag: "desviou_beco" } },
 { texto: "Ajudar Carmilla a silenciar o encontro rapidamente e recolher as provisões", efeitos: { devocao: 6, provisoes: 3, tensao: -3, sede: -2, alertaVilarejo: 1, flag: "saciada_hoje" } },
 ],
 },
 { fala: "carmilla", expressao: "magoada", texto: "Faltam seis noites. Se pretende continuar ao meu lado até o eclipse, não finja surpresa com a minha natureza.", porTensao: {
 "0": "Faltam seis noites. Eu sabia que podia confiar em você quando o cerco apertasse.",
 "1": "Faltam seis noites. Ainda estamos do mesmo lado, mesmo quando discordamos.",
 "2": "Faltam seis noites. Se cada passo aqui vira um julgamento, talvez o castelo seja pequeno demais para nós dois.",
 "3": "Faltam seis noites. Melhor saber agora se você vai correr quando a ponte se abrir.",
 } },
 { vai: "hub_vielas", efeitos: { local: "vielas" } },
 ],
 };

 /* --- ATO V: VOTO DO ECLIPSE (Noites 25–30) --- */

 C.carmilla_ato5_meio = {
 fundo: "solar",
 nome: "Solar do Burgomestre, vigésima sexta noite",
 expressao: "predadora",
 passos: [
 { narrador: "Com os jardins do Solar finalmente ao alcance, a cocheira iluminada e a casa principal exibem a última peça do quebra-cabeça: o salvo-conduto que libera a estrada além da floresta — e os registros dos caçadores que pretendem marchar sobre Karnstein no trigésimo amanhecer.", efeitos: { local: "solar" } },
 { fala: "carmilla", expressao: "enigmatica", texto: "Quatro noites. Se conseguirmos o salvo-conduto e prepararmos a passagem antes do eclipse, poderemos escolher nosso destino sem que o vilarejo decida por nós." },
 { narrador: "Ela aperta sua mão friamente sob a chuva fina. Pela primeira vez em séculos, o plano dela inclui duas pessoas." },
 { vai: "hub_solar", efeitos: { local: "solar" } },
 ],
 };

 C.carmilla_n30_crepusculo = {
 fundo: "solar",
 nome: "Solar do Burgomestre, trigésimo crepúsculo",
 expressao: "neutra",
 passos: [
 { narrador: "O trigésimo crepúsculo cai com o céu anormalmente limpo. A lua cheia surge enorme sobre as torres de Karnstein, pronta para o eclipse da madrugada. A névoa na ponte já começa a se desfazer.", efeitos: { local: "solar" } },
 { fala: "carmilla", expressao: "vulneravel", texto: "Esta é a última noite do ciclo. Se houver algo a preparar antes que a lua escureça, faça agora." },
 {
 escolha: "Qual preparativo você conclui neste último crepúsculo?",
 opcoes: [
 { texto: "Confirmar o salvo-conduto e deixar a passagem da ponte preparada", requer: { salvo_conduto: 1 }, efeitos: { flag: "preparo_final", xp: 2 } },
 { texto: "Usar a chave mestra para liberar a carruagem na cocheira", requer: { chave_mestra: 1 }, efeitos: { flag: "preparo_final", devocao: 3 } },
 { texto: "Ficar ao lado de Carmilla e preparar o voto de sangue em silêncio", requer: { devocao: 75 }, efeitos: { flag: "preparo_final", devocao: 6 } },
 { texto: "Seguir para o lago sem concluir preparativos", efeitos: { devocao: 2 } },
 ],
 },
 { vai: "hub_solar", efeitos: { local: "solar" } },
 ],
 };

 C.carmilla_n30_meianoite = {
 fundo: "lago",
 nome: "Orla do Lago, trigésima meia-noite",
 expressao: "vulneravel",
 passos: [
 { narrador: "A sombra da terra começa a morder a borda prateada da lua. O eclipse anunciado nos tomos de Karnstein finalmente começou.", efeitos: { local: "lago" } },
 { fala: "carmilla", expressao: "vulneravel", texto: "Se eu atravessar mais um século sozinha, vou lembrar de cada palavra que você disse aqui. Provavelmente vou lembrar errado — vou fazer você parecer ainda mais impossível.", porEstagio: {
 "1": "Se eu ficar aqui depois que você partir, o castelo vai parecer ainda mais vazio.",
 "3": "Em vinte e nove noites, você desmontou hábitos que levei trezentos anos para construir.",
 "5": "Se esta noite acabar sem você, o resto dos séculos não serve para nada.",
 } },
 {
 escolha: "Sua resposta sob o início do eclipse:",
 opcoes: [
 { texto: "Declarar o que sente com todas as palavras, sem medo do que ela é", requer: { devocao: 80, tensaoAte: 40 }, efeitos: { devocao: 8, flag: "preparo_final", flag2: "confessou_amor" } },
 { texto: "Dizer que qualquer caminho que escolherem será dividido a dois", efeitos: { devocao: 5 } },
 { texto: "Apertar a mão fria dela em silêncio até a lua fechar", efeitos: { devocao: 4, tensao: -2 } },
 ],
 },
 { vai: "hub_lago", efeitos: { local: "lago" } },
 ],
 };

 C.carmilla_n30_madrugada = {
 fundo: "lago",
 nome: "O Eclipse",
 expressao: "vulneravel",
 passos: [{ vai: "carmilla_final_decisao" }],
 };

 /* ================= MADRUGADAS GUIADAS 01 A 15 ========================== */

 function criarNoite(cfg) {
 const passos = [
 { narrador: cfg.abertura, efeitos: { local: cfg.local || "aposentos" } },
 { fala: "carmilla", expressao: cfg.exp || "neutra", texto: cfg.fala1["1"], porEstagio: cfg.fala1 },
 { escolha: cfg.pergunta1, opcoes: cfg.opcoes1 },
 { narrador: cfg.reacao["0"], porTensao: cfg.reacao },
 { fala: "carmilla", expressao: cfg.exp2 || "neutra", texto: cfg.fala2 },
 ];

 if (cfg.pericia) {
 passos.push({
 escolha: cfg.pergunta2 || "A madrugada se fecha. O que você faz?",
 opcoes: [
 { texto: "Refletir sobre o que aprendeu nesta etapa (Perícia)", vai: "carmilla_pericia_escolha" },
 { texto: "Deitar-se e dormir até o próximo crepúsculo", fimFaixa: true },
 ],
 });
 } else {
 passos.push({
 escolha: cfg.pergunta2 || "Como você encerra a madrugada?",
 opcoes: cfg.opcoes2 || [
 { texto: "Deixar o candelabro aceso e dormir", fimFaixa: true },
 { texto: "Anotar os acontecimentos no diário antes de dormir", fimFaixa: true, efeitos: { xp: 1 } },
 ],
 });
 }

 C[cfg.id] = {
 fundo: cfg.fundo || "aposentos",
 nome: cfg.nome,
 expressao: cfg.exp || "neutra",
 passos: passos,
 };
 }

 /* --- NOITE 01 --- */
 criarNoite({
 id: "carmilla_noite_01",
 nome: "Aposentos, primeira madrugada",
 exp: "enigmatica",
 abertura: "A chuva diminuiu para um tamborilar contínuo nas telhas de ardósia. A porta dos aposentos se abre sem ranger: Carmilla entra descalça, a camisola pálida quase confundida com a névoa da janela, e observa a chama curta do candelabro.",
 fala1: {
 "1": "Você não trancou a porta. Coragem ou hábito de quem passou tempo demais romantizando castelos antigos?",
 "3": "Você nunca tranca a porta quando estou por perto. É um hábito perigoso — e o mais agradável que encontrei em um século.",
 "5": "A porta aberta já é um convite que eu reconheço de olhos fechados.",
 },
 pergunta1: "A primeira madrugada avança. Como você conduz a conversa?",
 opcoes1: [
 { texto: "Dizer que o castelo é fascinante e convidá-la a sentar junto à vela", efeitos: { devocao: 5, flag: "convidou_noite1" } },
 { texto: "Mostrar seu leitor portátil e explicar o que é música gótica", efeitos: { devocao: 4, xp: 2, flag: "mostrou_darkwave" } },
 { texto: "Perguntar por que a pele dela é tão gelada e onde ela esteve", efeitos: { tensao: 4, devocao: 1, flag: "questionou_noite1" } },
 { texto: "Ficar em silêncio e apenas sustentar o olhar dela", efeitos: { devocao: 3 } },
 ],
 reacao: {
 "0": "Ela se aproxima da mesa, o sorriso sombrio suavizado pela luz âmbar. Por um instante, o castelo inteiro parece menor e menos frio.",
 "1": "Ela inclina a cabeça, avaliando cada palavra com uma paciência antiga que mistura encanto e advertência.",
 "2": "O olhar dela endurece por um segundo antes de voltar à cortesia distante. A conversa deixa uma linha invisível entre vocês.",
 "3": "Ela recua dois passos até a sombra da porta, fechando-se atrás de uma frieza aristocrática absoluta.",
 },
 fala2: "Descanse enquanto o sol ainda não alcançou as torres. Amanhã a névoa continuará no lugar.",
 });

 /* --- NOITE 02 --- */
 criarNoite({
 id: "carmilla_noite_02",
 nome: "Aposentos, segunda madrugada",
 exp: "sorriso_sombrio",
 abertura: "O vento uiva na chaminé vazia. Quando você acorda sobressaltado por um passo suave no corredor, Carmilla já está sentada na poltrona perto da janela, escovando lentamente os cabelos negros lisos com os próprios dedos.",
 fala1: {
 "1": "Suas roupas de viagem são curiosas. Preto sobre preto, botas pesadas, prata nos dedos. No meu tempo, só vestíamos assim quando alguém importante morria.",
 "3": "Ainda gosto do contraste das suas roupas escuras contra a pedra pálida deste quarto. Você parece ter sido desenhado para estas paredes.",
 "5": "Se eu pudesse escolher quem se perderia naquela floresta, escolheria exatamente você.",
 },
 pergunta1: "Como você responde à observação dela sobre seu visual gótico?",
 opcoes1: [
 { texto: "Responder que o luto virou estética — e que ela entenderia melhor que ninguém", efeitos: { devocao: 5, xp: 1 } },
 { texto: "Perguntar se ela já conheceu outros viajantes perdidos na mata", efeitos: { devocao: 2, tensao: 2 } },
 { texto: "Brincar que a camisola pálida dela também não é nada discreta de madrugada", efeitos: { devocao: 4, tensao: -1 } },
 { texto: "Mudar de assunto e conferir se há lenha suficiente para a noite", efeitos: { calor: 1, devocao: 1 } },
 ],
 reacao: {
 "0": "Um riso baixo e raro escapa dos lábios dela. A distância formal entre anfitriã e hóspede encolhe um passo.",
 "1": "Ela sustenta seu olhar com curiosidade afiada, como quem anota mentalmente um detalhe valioso.",
 "2": "O sorriso desaparece antes de completar a curva. Ela vira o rosto para a vidraça molhada.",
 "3": "O quarto esfria de repente. Ela se levanta sem despedida longa e desliza para fora da luz da vela.",
 },
 fala2: "Os séculos mudam as palavras, mas as pessoas atraídas pela noite sempre se reconhecem.",
 });

 /* --- NOITE 03 --- */
 criarNoite({
 id: "carmilla_noite_03",
 nome: "Salão da Lareira, terceira madrugada",
 fundo: "salao",
 local: "salao",
 exp: "enigmatica",
 abertura: "As brasas da lareira iluminam metade do salão em âmbar escuro. Carmilla segura uma taça de vinho tinto que não leva aos lábios, apenas gira o líquido contra a luz do fogo.",
 fala1: {
 "1": "Três noites e você não tentou arrombar nenhuma porta trancada. Ou é muito educado, ou sabe esperar a hora certa.",
 "3": "Três noites. Você já sabe onde cada tábua range neste salão e mesmo assim continua vindo me encontrar.",
 "5": "Três noites bastaram para o salão deixar de ecoar como um túmulo.",
 },
 pergunta1: "O fogo estala baixo. O que você faz?",
 opcoes1: [
 { texto: "Sentar-se perto dela e perguntar por que ela nunca bebe o vinho", efeitos: { devocao: 4, tensao: 2, flag: "notou_vinho" } },
 { texto: "Colocar uma faixa suave de darkwave no leitor portátil em volume baixo", efeitos: { devocao: 6, xp: 2, flag: "musica_salao" } },
 { texto: "Trazer mais lenha para manter o salão aquecido até o amanhecer", efeitos: { calor: 1, devocao: 3 } },
 { texto: "Dizer que prefere se recolher antes que o cansaço pese", efeitos: { vitalidade: 3 } },
 ],
 reacao: {
 "0": "Ela pousa a taça intacta e apoia o queixo na mão, ouvindo você com uma atenção que faz o resto do castelo desaparecer.",
 "1": "Ela aceita a companhia, mas mantém os dedos recolhidos na manga da camisola, medindo o próprio espaço.",
 "2": "A pergunta ou a distância acende um brilho impaciente nos olhos dela. A lareira parece aquecer menos.",
 "3": "Ela deixa a taça na mesa com um estalo seco e se afasta para a penumbra das estantes.",
 },
 fala2: "Beba você, se quiser. O meu apetite obedece a outra safra.",
 });

 /* --- NOITE 04 --- */
 criarNoite({
 id: "carmilla_noite_04",
 nome: "Aposentos, quarta madrugada",
 exp: "languida",
 abertura: "Você desperta no meio da madrugada com a sensação nítida de um sonho febril: um felino negro saltando sobre o dossel e uma voz sussurrando seu nome rente ao ouvido. A janela está fechada, mas o quarto cheira a pinheiros úmidos.",
 fala1: {
 "1": "Dormiu mal? As paredes antigas de Karnstein guardam sonhos que não pertencem a quem dorme aqui.",
 "3": "Eu ouvi sua respiração mudar do corredor. Vim ver se a febre da mata não o alcançou.",
 "5": "Não precisa esconder o susto de mim. Fique quieto por um minuto; o sonho já passou.",
 },
 pergunta1: "O pulso ainda bate acelerado. Como você reage à presença dela?",
 opcoes1: [
 { texto: "Descrever o sonho sem esconder o fascínio que ele provocou", efeitos: { devocao: 5, torpor: 1, xp: 2 } },
 { texto: "Tocar a mão dela para conferir se ainda está acordado", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Perguntar diretamente se ela estava no quarto enquanto você dormia", efeitos: { tensao: 5, devocao: 1 } },
 { texto: "Beber água, respirar fundo e encerrar o assunto", efeitos: { vitalidade: 2 } },
 ],
 reacao: {
 "0": "Os dedos frios dela roçam seu pulso por um instante demorado demais, acalmando o ritmo do coração.",
 "1": "Ela ouve em silêncio, com a expressão indecifrável de quem reconhece cada detalhe do pesadelo.",
 "2": "Ela estreita os olhos e recua um passo. Desconfiança dentro do próprio quarto a irrita visivelmente.",
 "3": "O silêncio fica cortante. Ela fecha o xale imaginário nos ombros e vira as costas.",
 },
 fala2: "Sonhos em Karnstein raramente são avisos. Quase sempre são convites.",
 });

 /* --- NOITE 05 --- */
 criarNoite({
 id: "carmilla_noite_05",
 nome: "Aposentos, quinta madrugada",
 exp: "encantada",
 abertura: "A névoa lá fora brilha azulada sob o quarto crescente. Carmilla traz consigo um pequeno candelabro de bronze e um caderno encadernado em couro gasto que encontrou numa gaveta esquecida.",
 fala1: {
 "1": "Cinco noites. A maioria dos viajantes já teria perdido a calma com o silêncio daqui. Você parece até mais desperto depois da meia-noite.",
 "3": "Cinco noites e eu já reconheço o som dos seus passos antes mesmo de você subir a escada.",
 "5": "Cinco noites — e já me pego contando quantas ainda nos restam com alívio, não com tédio.",
 },
 pergunta1: "Ela estende o caderno antigo sobre a mesa. O que você faz?",
 opcoes1: [
 { texto: "Folhear as páginas com ela e comentar os desenhos de arquitetura gótica", efeitos: { devocao: 6, xp: 2 } },
 { texto: "Falar sobre a sua própria vida antes de se perder na floresta", efeitos: { devocao: 5, tensao: -2 } },
 { texto: "Perguntar por que há páginas arrancadas no fim do caderno", efeitos: { tensao: 4, xp: 2 } },
 { texto: "Agradecer o gesto e guardar o caderno para ler no crepúsculo", efeitos: { devocao: 3 } },
 ],
 reacao: {
 "0": "Os ombros dela relaxam ao lado dos seus. Por alguns minutos, vocês parecem dois estudantes dividindo uma mesa de biblioteca antiga.",
 "1": "Ela acompanha suas observações com um meio sorriso contido, evitando apenas tocar nas datas mais antigas.",
 "2": "Ela fecha o caderno antes que você chegue ao fim. Nem toda memória está disponível sob demanda.",
 "3": "Ela recolhe o caderno de volta contra o peito e deixa o quarto em passo rápido.",
 },
 fala2: "Guarde a curiosidade para as noites que vêm. Este castelo não entrega tudo de uma vez.",
 });

 /* --- NOITE 06 (COM PERÍCIA) --- */
 criarNoite({
 id: "carmilla_noite_06",
 nome: "Aposentos, sexta madrugada (Fim do Ato I)",
 exp: "enigmatica",
 pericia: true,
 abertura: "A primeira semana em Karnstein se encerra sob uma garoa fina. Carmilla retorna pouco antes do alvorecer: a barra do casaco de pele escuro que ela acaba de pendurar junto à porta está encharcada de orvalho e barro do lago.",
 fala1: {
 "1": "Seis noites completas. Você sobreviveu ao frio, à névoa e à minha companhia. Já é mais do que eu apostava no primeiro dia.",
 "3": "Seis noites. Confesso que já não me incomoda dividir as madrugadas com alguém que não tem pressa de ver o sol.",
 "5": "Seis noites, e o castelo já parece pequeno demais quando você não está no mesmo cômodo.",
 },
 pergunta1: "Você nota o casaco molhado junto à porta. Como encerra o Ato I?",
 opcoes1: [
 { texto: "Oferecer uma toalha seca sem fazer perguntas indiscretas", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Perguntar com franqueza o que ela foi fazer perto do lago tão tarde", efeitos: { devocao: 2, tensao: 4, flag: "perguntou_casaco" } },
 { texto: "Dizer que o primeiro ciclo passou rápido e que você pretende ficar inteiro até o trigésimo", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Apenas observar o casaco e desejar boa noite", efeitos: { devocao: 2 } },
 ],
 reacao: {
 "0": "Ela aceita o gesto sem recuar, os olhos escuros pousando nos seus com uma gratidão silenciosa e rara.",
 "1": "Ela percebe o que você notou, mas escolhe não corrigir nem mentir. A trégua entre vocês se mantém.",
 "2": "Ela tira o casaco do alcance da sua vista com um movimento seco. O assunto fica suspenso no ar.",
 "3": "Ela responde com frieza cortante que a anfitriã não deve satisfações de horário a um hóspede.",
 },
 fala2: "Descanse bem. A partir de amanhã, as alas fechadas do castelo começam a ceder.",
 });

 /* --- NOITE 07 --- */
 criarNoite({
 id: "carmilla_noite_07",
 nome: "Aposentos, sétima madrugada",
 exp: "neutra",
 abertura: "O cheiro de ervas amargas do boticário ainda acompanha suas mãos. Carmilla senta-se na beira da cama de dossel, observando a fumaça fina de uma vela que acabou de apagar.",
 fala1: {
 "1": "Os vivos têm obsessão por remédios e horários. Mesmo assim, fico satisfeita por você cuidar do próprio corpo.",
 "3": "Não quero ver você enfraquecer neste castelo. Prometa que vai usar o que encontrou no boticário se o frio apertar.",
 "5": "Cada batida do seu pulso neste quarto virou o som mais constante da minha noite. Cuide bem dela.",
 },
 pergunta1: "A vela se apaga e resta apenas o luar pela janela. O que você diz?",
 opcoes1: [
 { texto: "Prometer que vai manter a vitalidade alta e perguntar se ela também sente cansaço", efeitos: { devocao: 5, xp: 1 } },
 { texto: "Sentar-se ao lado dela no escuro e ouvir o vento na floresta", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Perguntar por que ela parece tão atenta ao ritmo do seu pulso", efeitos: { tensao: 3, devocao: 2 } },
 { texto: "Reacender a vela para manter o quarto claro", efeitos: { calor: -1, devocao: 1 } },
 ],
 reacao: {
 "0": "Ela inclina o rosto até o ombro quase tocar o seu. O frio dela já não assusta; parece abrigo.",
 "1": "Ela suspira baixo e desvia os olhos para o luar no piso de pedra.",
 "2": "Ela se ergue depressa, retomando a postura distante que usa como armadura.",
 "3": "O silêncio volta a pesar entre vocês como um muro de pedra.",
 },
 fala2: "O escuro nunca me cansou. O que cansa é atravessá-lo sem ter para quem voltar.",
 });

 /* --- NOITE 08 --- */
 criarNoite({
 id: "carmilla_noite_08",
 nome: "Salão da Lareira, oitava madrugada",
 fundo: "salao",
 local: "salao",
 exp: "encantada",
 abertura: "Uma partitura amarelada repousa sobre o velho cravo desafinado no canto do salão. Carmilla passa os dedos pelas teclas sem pressioná-las, como quem teme quebrar a memória da melodia.",
 fala1: {
 "1": "Ninguém toca este instrumento há mais de um século. As cordas provavelmente partiriam na primeira nota.",
 "3": "Você me apresentou suas canções elétricas de melancólicos modernos. Eu quase sinto vontade de tocar algo do meu tempo em troca.",
 "5": "Se o cravo ainda tivesse voz, eu tocaria apenas para ver você ouvir sem dizer nada.",
 },
 pergunta1: "Como você reage diante do cravo antigo?",
 opcoes1: [
 { texto: "Pedir que ela toque uma única nota, mesmo desafinada", efeitos: { devocao: 6, partitura_cravo: 1, xp: 2 } },
 { texto: "Dizer que o som de cordas velhas combina perfeitamente com o seu gosto musical", efeitos: { devocao: 5, tensao: -2 } },
 { texto: "Perguntar de que século exatamente é aquela partitura", efeitos: { tensao: 3, xp: 2 } },
 { texto: "Deixar o silêncio intacto e observar as mãos dela nas teclas", efeitos: { devocao: 4 } },
 ],
 reacao: {
 "0": "Uma nota grave e metálica vibra no salão vazio. Ela sorri sem ironia, genuinamente encantada pelo eco.",
 "1": "Ela recolhe as mãos com delicadeza, mas deixa a partitura virada para o seu lado.",
 "2": "Ela fecha a tampa do cravo com um baque abafado. Algumas perguntas cortam a música antes do começo.",
 "3": "Ela se afasta do instrumento sem olhar para trás.",
 },
 fala2: "A música é a única coisa que atravessa os séculos sem apodrecer.",
 });

 /* --- NOITE 09 --- */
 criarNoite({
 id: "carmilla_noite_09",
 nome: "Biblioteca de Karnstein, nona madrugada",
 fundo: "biblioteca",
 local: "biblioteca",
 exp: "enigmatica",
 abertura: "A biblioteca cheira a cola antiga, papel úmido e cera. Com a porta finalmente aberta, você encontra mapas genealógicos da Estíria e cartas lacradas com o brasão dos Karnstein.",
 fala1: {
 "1": "Cuidado com o que procura nas estantes altas. Genealogias antigas são cheias de mortos que não gostam de ser contados.",
 "3": "Você lê como quem procura um código secreto. Se quiser respostas, pergunte a mim antes de confiar no papel.",
 "5": "Tudo o que está escrito nestes livros é apenas a casca seca de quem eu fui antes de você chegar.",
 },
 pergunta1: "Entre as estantes altas, o que você faz?",
 opcoes1: [
 { texto: "Convidá-la a escolher um livro para lerem juntos junto à vela", efeitos: { devocao: 6, xp: 2 } },
 { texto: "Procurar a planta arquitetônica do castelo e do vale", efeitos: { planta_castelo: 1, xp: 3, devocao: 2 } },
 { texto: "Questionar por que todas as datas da família param no fim do século XVII", efeitos: { tensao: 5, xp: 2, flag: "questionou_1698" } },
 { texto: "Fechar os volumes e respeitar os segredos da casa por hoje", efeitos: { devocao: 4, tensao: -2 } },
 ],
 reacao: {
 "0": "Ela puxa um volume fino de poesia fúnebre e lê dois versos em voz baixa, quase um sussurro contra o seu ouvido.",
 "1": "Ela acompanha sua leitura com olhos atentos, sem impedir nem facilitar suas conclusões.",
 "2": "O tom dela esfria. Investigar o passado dela sem convite desperta uma defensiva antiga.",
 "3": "Ela apaga a vela da escrivaninha com dois dedos, encerrando a conversa no escuro.",
 },
 fala2: "Os livros mentem por excesso de prudência. A noite é mais honesta.",
 });

 /* --- NOITE 10 --- */
 criarNoite({
 id: "carmilla_noite_10",
 nome: "Aposentos, décima madrugada",
 exp: "vulneravel",
 abertura: "Um terço do ciclo lunar ficou para trás. Lá fora, um vento cortante sacode as árvores do jardim de espinheiros. Carmilla entra nos aposentos mais pálida do que de costume, apoiando-se brevemente na coluna da cama.",
 fala1: {
 "1": "Não me olhe com pena. É apenas uma noite longa sem descanso. Logo passa.",
 "3": "Dez noites. O meu corpo começa a cobrar o preço de ficar tempo demais dentro destas paredes sem descer ao vale.",
 "5": "Estou fraca esta noite, e odeio que você me veja assim. Fique perto, mesmo sem dizer nada.",
 },
 pergunta1: "A palidez dela é mais intensa do que nas noites anteriores. O que você faz?",
 opcoes1: [
 { texto: "Ficar ao lado dela em silêncio e segurar sua mão gelada", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Oferecer seu próprio pulso em silêncio, se for disso que ela precisa", efeitos: { devocao: 9, tensao: -4, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Perguntar abertamente do que ela realmente se alimenta", efeitos: { tensao: 5, devocao: 1 } },
 { texto: "Oferecer um pouco de vinho quente e sugerir que ela descanse", efeitos: { devocao: 3 } },
 ],
 reacao: {
 "0": "Ela fecha os olhos por um segundo prolongado. Quando volta a abri-los, a altivez cedeu lugar a uma entrega silenciosa.",
 "1": "Ela respira devagar e recupera a compostura, embora o olhar continue preso ao seu.",
 "2": "Ela afasta sua mão com brusquidão contida, irritada pela própria vulnerabilidade.",
 "3": "A fraqueza vira irritação seca. Ela deixa o quarto antes que você possa insistir.",
 },
 fala2: "Não se assuste com a minha sede. Assuste-se apenas no dia em que eu deixar de me importar com você.",
 });

 /* --- NOITE 11 --- */
 criarNoite({
 id: "carmilla_noite_11",
 nome: "Aposentos, décima primeira madrugada",
 exp: "enigmatica",
 abertura: "Você deixa o pequeno espelho de bolso ou o vidro do leitor portátil virado sobre a mesa. Quando Carmilla passa atrás de você para ajustar a cortina, o vidro reflete a janela, a chama da vela e o seu rosto — mas nenhum contorno dela.",
 fala1: {
 "1": "Você viu, não viu? O vidro é sempre educado demais para mostrar o que não pertence mais ao dia.",
 "3": "Eu sabia que esse momento chegaria. Olhe para mim diretamente, não para o reflexo que nunca vai responder.",
 "5": "Não preciso de espelho quando vejo o jeito como você olha para mim.",
 },
 pergunta1: "O reflexo vazio ainda brilha na mesa. Como você reage?",
 opcoes1: [
 { texto: "Virar o vidro para baixo e olhar diretamente nos olhos dela", efeitos: { devocao: 7, tensao: -3, flag: "aceitou_sem_reflexo" } },
 { texto: "Dizer com humor seco que isso explica por que ela nunca usa o espelho do quarto", efeitos: { devocao: 5, tensao: -1 } },
 { texto: "Perguntar sem rodeios se ela é uma vampira", efeitos: { devocao: 3, tensao: 4, xp: 2, flag: "nomeou_vampira" } },
 { texto: "Recuar até a janela em silêncio", efeitos: { tensao: 5 } },
 ],
 reacao: {
 "0": "Ela toca seu queixo com os dedos frios, surpresa por não encontrar repulsa no seu olhar.",
 "1": "Ela sustenta seu olhar sem piscar. O segredo está praticamente inteiro sobre a mesa.",
 "2": "Ela ri sem humor e se afasta da mesa, pronta para se defender caso você recue.",
 "3": "O quarto parece gelar de vez. A distância entre vocês volta a ser a da primeira noite.",
 },
 fala2: "Amanhã, na biblioteca, eu não vou mais esconder o retrato. Prepare-se para conhecer o meu nome inteiro.",
 });

 /* --- NOITE 12 (COM PERÍCIA) --- */
 criarNoite({
 id: "carmilla_noite_12",
 nome: "Aposentos, décima segunda madrugada (Fim do Ato II)",
 exp: "vulneravel",
 pericia: true,
 abertura: "Depois do retrato de 1698 na biblioteca, o castelo inteiro parece ter mudado de densidade. Carmilla entra nos aposentos já trazendo o casaco de pele escuro dobrado sobre o braço, pronta para o que começa amanhã.",
 fala1: {
 "1": "Você sabe quem eu sou agora. Mircalla de Karnstein. Ainda tem certeza de que quer atravessar a margem do lago comigo amanhã?",
 "3": "Doze noites e nenhuma palavra de fuga. Você é a coisa mais imprudente — e mais rara — que já entrou nesta casa.",
 "5": "Agora que não há mais véu entre nós, o resto do mundo parece um detalhe pequeno demais.",
 },
 pergunta1: "O Ato II termina com a verdade revelada. O que você responde?",
 opcoes1: [
 { texto: "Confirmar que vai com ela ao vilarejo amanhã à noite", efeitos: { devocao: 7, xp: 2, flag: "pronto_cacadas" } },
 { texto: "Dizer que vai, mas para garantir que nenhum dos dois se perca no processo", efeitos: { devocao: 5, tensao: 1, xp: 2 } },
 { texto: "Admitir que sente medo, mas não pretende abandoná-la", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Dizer que ainda não decidiu se aprova o que ela faz para sobreviver", efeitos: { tensao: 5, devocao: 1 } },
 ],
 reacao: {
 "0": "Ela pousa o casaco sobre a cadeira e encosta os lábios frios de leve na sua têmpora, antes de recuar com um sorriso contido.",
 "1": "Ela acena devagar, respeitando a honestidade que você manteve mesmo diante da verdade.",
 "2": "Ela ergue o queixo com orgulho ferido. O pacto de convivência entra numa fase delicada.",
 "3": "Ela sai sem dizer boa noite, deixando o casaco de pele como aviso silencioso para amanhã.",
 },
 fala2: "Durma enquanto pode. A partir de amanhã, a noite deixa de ser apenas conversa.",
 });

 /* --- NOITE 13 --- */
 criarNoite({
 id: "carmilla_noite_13",
 nome: "Aposentos, décima terceira madrugada",
 exp: "predadora",
 abertura: "O cheiro da névoa da encruzilhada ainda está preso às suas roupas. De volta ao castelo após a abertura do caminho para o vilarejo, Carmilla retira o casaco de pele escuro e deixa a camisola clara respirar sob a luz do candelabro.",
 fala1: {
 "1": "A taverna da encruzilhada é sempre cheia de gente que bebe demais e olha pouco para as sombras. É lá que a minha sobrevivência acontece.",
 "3": "Ter você ao meu lado fora dos muros mudou o sabor da noite. Eu já não me sinto apenas um espectro rondando o povoado.",
 "5": "Quando você caminha comigo na névoa, até a caçada deixa de parecer solidão.",
 },
 pergunta1: "De volta ao castelo, como você processa o que viu no vilarejo?",
 opcoes1: [
 { texto: "Dizer que entendeu a natureza dela e que vai ajudá-la a agir sem deixar rastros", efeitos: { devocao: 6, xp: 2 } },
 { texto: "Pedir que ela evite matar sempre que puder — contenção antes de excesso", efeitos: { devocao: 4, tensao: 2 } },
 { texto: "Oferecer o próprio sangue no silêncio do quarto para que ela não precise voltar lá amanhã", efeitos: { devocao: 8, tensao: -3, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Dizer que o vilarejo não é terreno de caça e que isso vai acabar mal", efeitos: { tensao: 6, devocao: -1 } },
 ],
 reacao: {
 "0": "Ela se senta ao seu lado na cama, o olhar predador derretendo devagar até virar ternura sombria.",
 "1": "Ela ouve suas condições sem interromper. Há atrito, mas há respeito.",
 "2": "Ela estreita os olhos e lembra que moral de dia claro não sustenta quem vive na noite.",
 "3": "A discussão esfria o quarto inteiro. Ela se recolhe perto da janela de costas para você.",
 },
 fala2: "Cada escolha que fazemos naquela estrada deixa um eco. Escolha com cuidado.",
 });

 /* --- NOITE 14 --- */
 criarNoite({
 id: "carmilla_noite_14",
 nome: "Aposentos, décima quarta madrugada",
 exp: "sorriso_sombrio",
 abertura: "Metade do segundo ato já ficou para trás e a chuva voltou a bater contra os vitrais. Carmilla observa você limpar a lama das botas pesadas e arrumar os objetos recolhidos na mochila.",
 fala1: {
 "1": "Você se move melhor na névoa do que eu esperava. Quase parece que a floresta escolheu um cúmplice à altura.",
 "3": "Gosto de ver você de volta a este quarto inteiro. Cada vez que descemos ao vilarejo, confesso que vigio você mais do que vigio os viajantes.",
 "5": "Se alguém naquela taverna encostasse em você, eu esqueceria toda a prudência de trezentos anos.",
 },
 pergunta1: "Como você responde à confissão protetora dela?",
 opcoes1: [
 { texto: "Sorrir e dizer que vocês dois formam uma dupla perigosa demais para o vale", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Lembrá-la de que você sabe se cuidar, mas gosta de tê-la por perto", efeitos: { devocao: 5 } },
 { texto: "Dizer que o ciúme e a possessividade dela às vezes assustam mais que a floresta", efeitos: { tensao: 4, devocao: 2 } },
 { texto: "Checar os suprimentos de medicina para garantir que nenhum dos dois falhe", efeitos: { xp: 2, devocao: 2 } },
 ],
 reacao: {
 "0": "Um sorriso sombrio e afetuoso cruza o rosto pálido dela. A cumplicidade entre vocês é palpável.",
 "1": "Ela inclina a cabeça, aceitando o limite sem perder o brilho intenso no olhar.",
 "2": "Ela franze a testa: cuidado e posse sempre andaram juntos na história dela.",
 "3": "Ela se cala com frieza cortante, voltando a vigiar o corredor vazio.",
 },
 fala2: "A noite ainda é longa, mas você já sabe caminhar dentro dela.",
 });

 /* --- NOITE 15 --- */
 criarNoite({
 id: "carmilla_noite_15",
 nome: "Salão da Lareira, décima quinta madrugada",
 fundo: "salao",
 local: "salao",
 exp: "vulneravel",
 abertura: "Quinze noites: a metade exata do ciclo lunar. O salão está silencioso e morno; lá fora, a lua cheia brilha através da névoa fina sobre o lago. Carmilla apoia as costas na poltrona de veludo e fecha os olhos por um instante.",
 fala1: {
 "1": "Metade do caminho. Quinze noites se passaram e quinze ainda nos separam do eclipse. Você ainda quer atravessar a ponte quando ela abrir?",
 "3": "Quinze noites. Antes de você, quinze noites eram um piscar de olhos vazio. Agora cada uma tem um peso diferente.",
 "5": "Metade do ciclo. E, pela primeira vez em três séculos, eu tenho medo de que o tempo corra depressa demais.",
 },
 pergunta1: "No meio exato das trinta noites, o que você diz a Carmilla?",
 opcoes1: [
 { texto: "Dizer que ainda não pensa em ir embora — só em viver as quinze noites que faltam com ela", efeitos: { devocao: 7, tensao: -2, flag: "meio_ciclo_devoto" } },
 { texto: "Ser honesto: você sente algo forte, mas precisa ver até onde o vilarejo vai empurrar vocês", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Oferecer seu pulso sob a luz da lareira como marco da metade do ciclo", efeitos: { devocao: 9, tensao: -4, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Dizer que conta as noites para poder voltar à estrada", efeitos: { tensao: 7, devocao: -2 } },
 ],
 reacao: {
 "0": "Ela abre os olhos e pousa a mão fria sobre o seu peito, sentindo o calor constante sob o tecido escuro. O salão inteiro parece suspenso fora do tempo.",
 "1": "Ela escuta com serenidade melancólica, guardando cada palavra como quem calcula o futuro.",
 "2": "O rosto dela se fecha numa expressão magoada que ela tenta disfarçar com altivez.",
 "3": "Ela se levanta em silêncio e desaparece na escadaria de pedra antes que a última brasa se apague.",
 },
 fala2: "Quinze noites restantes. O que construirmos a partir de amanhã vai decidir o eclipse.",
 });

 /* ================= FALLBACK SEGURO PARA NOITES 16–29 =================== */
 /* Será substituído integralmente quando noites2.js for adicionado. */

 C.carmilla_noite_padrao = {
 fundo: "aposentos",
 nome: "Aposentos, madrugada",
 visual: "auto",
 expressao: "neutra",
 passos: [
 { narrador: "A madrugada cai sobre Karnstein. Antes do primeiro clarão no horizonte, Carmilla retorna aos aposentos em silêncio.", efeitos: { local: "aposentos" } },
 { fala: "carmilla", texto: "Mais uma noite se fecha sobre o vale. Ainda há tempo — ou quase nenhum.", porEstagio: {
 "1": "Mais uma noite se fecha sobre o vale. Mantenha o calor aceso se pretende atravessar o ciclo.",
 "3": "Mais uma noite se fecha sobre o vale. Cada vez que retorno, o silêncio do castelo parece esperar por dois.",
 "5": "Mais uma noite juntos. O amanhecer lá fora já não parece tão longo quando você está aqui.",
 } },
 {
 escolha: "Antes do amanhecer, o que você faz?",
 opcoes: [
 { texto: "Conversar com calma sobre o que viram hoje", efeitos: { devocao: 3, xp: 1 } },
 { texto: "Oferecer o próprio pulso em silêncio para acalmar a sede dela", efeitos: { devocao: 7, tensao: -3, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Questionar friamente as saídas noturnas dela", efeitos: { tensao: 6, devocao: -1 } },
 { texto: "Recolher-se em silêncio e guardar forças", efeitos: { vitalidade: 2 } },
 ],
 },
 {
 escolha: "Fechar a madrugada:",
 opcoes: [
 { texto: "Dormir até o próximo crepúsculo", fimFaixa: true },
 ],
 },
 ],
 };
})();
