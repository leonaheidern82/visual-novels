/* ============================================================================
 KARNSTEIN — TRINTA NOITES COM CARMILLA
 Madrugadas guiadas 16 a 29 (fim do Ato III, Ato IV e Ato V até a véspera
 do eclipse). A madrugada 30 (carmilla_n30_madrugada) permanece em campanha.js.

 Como integrar:
 - Em index.html, adicione <script src="js/noites2.js"></script> logo após
 <script src="js/campanha.js"></script>.
 - Em build/simular.js, inclua "js/noites2.js" logo após "js/campanha.js".

 Padrão autoral:
 - Duas decisões por madrugada; a primeira conduz o diálogo e a segunda
 encerra a faixa (sempre com opção segura de descanso).
 - Nas madrugadas 18 e 24, a segunda decisão abre acesso à cena compartilhada
 carmilla_pericia_escolha (definida em campanha.js).
 ============================================================================ */

(function () {
 const C = DADOS.cenas;

 DADOS.noites = DADOS.noites || {};
 for (let d = 16; d <= 29; d++) {
 DADOS.noites[String(d)] = "carmilla_noite_" + String(d).padStart(2, "0");
 }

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
 visual: cfg.visual || undefined,
 expressao: cfg.exp || "neutra",
 passos: passos,
 };
 }

 /* ================= FIM DO ATO III — CAÇADA E REVELAÇÃO (16–18) ========= */

 /* --- NOITE 16 --- */
 criarNoite({
 id: "carmilla_noite_16",
 nome: "Aposentos, décima sexta madrugada",
 exp: "vulneravel",
 abertura: "Você acorda antes dela se afastar da janela. A chuva fina risca o vidro gótico, e Carmilla aperta a barra da camisola contra o peito, respirando sem necessidade — um cacoete de quem já foi viva e às vezes esquece que não precisa mais de ar.",
 fala1: {
 "1": "Não me olhe assim. Mesmo depois de séculos, certas noites trazem lembranças que não pedem licença para entrar.",
 "3": "Sonhei com o salão cheio de velas antes da peste que fechou Karnstein. Acordei lembrando de rostos que já viraram pó — e aliviada por ainda ouvir sua respiração neste quarto.",
 "5": "Eu passei trezentos anos tentando não lembrar como era o calor de outra pessoa acordando ao meu lado. Você estragou esse silêncio inteiro, e eu não sei se agradeço ou temo isso.",
 },
 pergunta1: "Ela permanece de costas para o candelabro. Como você a acolhe?",
 opcoes1: [
 { texto: "Aproximar-se em silêncio e ficar ao lado dela junto à janela", efeitos: { devocao: 6, tensao: -2, flag: "janela_noite16" } },
 { texto: "Perguntar com delicadeza sobre o tempo anterior a 1698", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Colocar uma música suave no leitor portátil para afastar o peso da lembrança", efeitos: { devocao: 6, tensao: -1 } },
 { texto: "Dizer que o passado dela não muda o perigo real que o vilarejo representa hoje", efeitos: { tensao: 4, xp: 1 } },
 ],
 reacao: {
 "0": "Ela encosta o ombro frio no seu, os cabelos negros lisos tocando a manga da sua camisa. A madrugada corre devagar e sem sobressaltos.",
 "1": "Ela ouve em silêncio e acena de leve. A distância diminui, embora parte dela continue vigiando o horizonte.",
 "2": "Ela se afasta da janela com um gesto seco, guardando a lembrança de volta atrás da frieza aristocrática.",
 "3": "O quarto fica dividido por um silêncio espesso. Ela cruza os braços e evita cruzar seu olhar até o amanhecer.",
 },
 fala2: "Não se acostume a me ver desarmada. Amanhã a névoa volta a cobrar a nossa atenção.",
 });

 /* --- NOITE 17 --- */
 criarNoite({
 id: "carmilla_noite_17",
 nome: "Salão da Lareira, décima sétima madrugada",
 fundo: "salao",
 local: "salao",
 exp: "predadora",
 abertura: "As brasas da lareira iluminam o mapa do vale aberto sobre o tapete gasto. Carmilla inclina-se sobre o papel, a camisola pálida contrastando com as manchas escuras de tinta onde vocês marcaram a taverna e a entrada das vielas.",
 fala1: {
 "1": "Os viajantes da encruzilhada já comentam sobre sombras no pátio. Em breve a taverna deixará de ser suficiente.",
 "3": "Os rumores começaram a correr entre os cocheiros. Ainda temos tempo, mas cada descida ao povoado pede mais cálculo do que impulso.",
 "5": "Eles vão fechar as portas mais cedo a partir desta semana. Enquanto você estiver comigo, nenhuma tranca deles nos separa.",
 },
 pergunta1: "Diante dos rumores no povoado, o que você sugere?",
 opcoes1: [
 { texto: "Revisar rotas discretas pelo lago para evitar olhos curiosos", efeitos: { devocao: 4, xp: 3, alertaVilarejo: -1 } },
 { texto: "Oferecer seu próprio sangue hoje para poupar mais uma visita à taverna", efeitos: { devocao: 8, tensao: -3, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Propor que ela passe a escolher apenas viajantes de passagem, nunca moradores fixos", efeitos: { devocao: 4, tensao: 2 } },
 { texto: "Alertá-la de que continuar caçando lá embaixo vai trazer caçadores ao castelo", efeitos: { tensao: 5, devocao: -1 } },
 ],
 reacao: {
 "0": "Ela traça a rota com o dedo fino ao lado do seu. O planejamento conjunto tem a naturalidade de quem divide o mesmo destino.",
 "1": "Ela pondera seu argumento sem ironia, ajustando os planos para a semana seguinte.",
 "2": "O brilho predador volta aos olhos dela: prudência demais, na visão dela, parece fraqueza.",
 "3": "Ela dobra o mapa abruptamente e o deixa sobre o aparador, encerrando a conversa.",
 },
 fala2: "O medo deles é previsível. O nosso único risco real é hesitar na hora errada.",
 });

 /* --- NOITE 18 (COM PERÍCIA) --- */
 criarNoite({
 id: "carmilla_noite_18",
 nome: "Aposentos, décima oitava madrugada (Fim do Ato III)",
 exp: "vulneravel",
 pericia: true,
 abertura: "Os sinos que tocaram fora de hora no vilarejo ainda parecem vibrar no ar úmido. De volta aos aposentos, Carmilla pendura o casaco de pele escuro no cabideiro e observa o clarão distante das fogueiras acesas nas esquinas do povoado.",
 fala1: {
 "1": "Dezoito noites. O vilarejo despertou do sono pesado e começou a vigiar as próprias ruas. A partir de amanhã, as vielas estarão em alerta.",
 "3": "Dezoito noites e você continuou caminhando comigo mesmo depois de ver o que eu faço na névoa. Poucos mortais teriam estômago para isso.",
 "5": "Dezoito noites. Lá embaixo eles acendem fogueiras contra mim, e aqui em cima você acende velas para me esperar. Isso vale mais do que qualquer século.",
 },
 pergunta1: "O Ato III se encerra com o vilarejo em alerta. O que você diz antes de dormir?",
 opcoes1: [
 { texto: "Dizer que enfrentarão as vielas juntos, sem deixar que o medo do povoado os separe", efeitos: { devocao: 7, tensao: -2, xp: 2 } },
 { texto: "Afirmar que continuará ao lado dela, mas mantendo a cabeça fria diante das rondas", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Perguntar se ela já pensou em partir deste vale antes que os vigias subam", efeitos: { devocao: 4, tensao: 2, flag: "sugeriu_partir" } },
 { texto: "Lembrar que a vigilância só cresceu por causa das caçadas frequentes", efeitos: { tensao: 6, devocao: -1 } },
 ],
 reacao: {
 "0": "Ela pousa a palma fria contra o seu rosto, os olhos escuros serenos apesar das fogueiras distantes.",
 "1": "Ela acena devagar, reconhecendo que a próxima semana será mais estreita e perigosa.",
 "2": "O sorriso dela desaparece. A suspeita de que você pode recuar quando o cerco fechar a deixa tensa.",
 "3": "Ela apaga o candelabro antes da hora, deixando apenas o brilho das fogueiras do vale refletido no vidro.",
 },
 fala2: "Guarde suas forças. Nas vielas, cada esquina tem ouvidos.",
 });

 /* ================= ATO IV — SEDE E VIGILÂNCIA (19–24) ================== */

 /* --- NOITE 19 --- */
 criarNoite({
 id: "carmilla_noite_19",
 nome: "Aposentos, décima nona madrugada",
 exp: "irritada",
 abertura: "O cheiro forte de alho seco e fumaça de pinho subiu até a margem do lago. Carmilla anda de um lado ao outro dos aposentos com passos silenciosos, a camisola pálida agitando-se com a impaciência contida.",
 fala1: {
 "1": "Guirlandas de alho, portas trancadas ao pôr do sol e homens armados com foices. É sempre o mesmo teatro quando a minha presença é notada.",
 "3": "As vielas agora cheiram a medo e fumaça. Odeio quando a noite vira um campo cercado — especialmente agora que preciso garantir que você volte inteiro.",
 "5": "Se eles acham que lampiões e superstição vão me manter longe do que preciso, esqueceram com quem dividem este vale.",
 },
 pergunta1: "A impaciência dela toma o quarto. Como você intervém?",
 opcoes1: [
 { texto: "Segurar a mão dela para fazê-la parar de andar e acalmar o ritmo", efeitos: { devocao: 6, tensao: -3 } },
 { texto: "Analisar racionalmente os horários das rondas para encontrar brechas seguras", efeitos: { devocao: 4, xp: 3 } },
 { texto: "Oferecer seu pulso para conter a sede dela antes que ela se arrisque nas vielas", efeitos: { devocao: 8, tensao: -3, vitalidade: -12, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Dizer que o pânico dos moradores é compreensível diante das vítimas", efeitos: { tensao: 6, devocao: -2 } },
 ],
 reacao: {
 "0": "A tensão nos ombros dela cede devagar ao seu toque. Ela apoia a testa na sua por um segundo breve.",
 "1": "Ela para junto à mesa e respira fundo, aceitando a estratégia sem discutir.",
 "2": "Ela solta um riso seco, irritada por sentir que você defende quem a caçaria sem hesitar.",
 "3": "O olhar dela endurece para uma frieza predadora. A madrugada termina em silêncio hostil.",
 },
 fala2: "Precisamos da chave do Solar. O escrivão das vielas não vai guardá-la para sempre.",
 });

 /* --- NOITE 20 --- */
 criarNoite({
 id: "carmilla_noite_20",
 nome: "Aposentos, vigésima madrugada",
 exp: "languida",
 abertura: "Vinte noites concluídas. Faltam apenas dez para o eclipse lunar. A névoa lá fora parece mais fina nas madrugadas frias, deixando entrever a silhueta escura das montanhas ao redor do vale.",
 fala1: {
 "1": "Dez noites restantes. Você já notou que o nevoeiro está cedendo nas bordas? O ciclo não costuma esperar quem se atrasa.",
 "3": "Vinte noites. Quando você entrou por aquele portão encharcado de chuva, eu achei que seria apenas uma distração breve.",
 "5": "Restam dez noites para o eclipse. Confesso que a ideia de acordar na trigésima primeira sem ouvir sua voz me assusta mais do que os vigias do burgomestre.",
 },
 pergunta1: "O peso da contagem regressiva paira no quarto. O que você responde?",
 opcoes1: [
 { texto: "Dizer que você também não imagina mais voltar à rotina vazia de antes", efeitos: { devocao: 7, tensao: -2 } },
 { texto: "Lembrá-la de que ainda precisam da chave do Solar para ter liberdade de escolha", efeitos: { devocao: 4, xp: 2 } },
 { texto: "Tocar uma faixa melancólica no leitor portátil enquanto observam a névoa", efeitos: { devocao: 6, tensao: -1 } },
 { texto: "Dizer que prefere não fazer promessas enquanto o vilarejo estiver em pé de guerra", efeitos: { tensao: 4, devocao: 1 } },
 ],
 reacao: {
 "0": "Ela fecha os olhos e sorri com uma serenidade rara, segurando seus dedos entre os dela.",
 "1": "Ela concorda em silêncio, mantendo os olhos fixos na linha escura das montanhas.",
 "2": "O silêncio se estende com um peso de dúvida que nenhum dos dois tenta quebrar.",
 "3": "Ela se retira para o canto mais escuro do quarto, fechada em si mesma.",
 },
 fala2: "Dez noites passam depressa quando há algo a perder.",
 });

 /* --- NOITE 21 --- */
 criarNoite({
 id: "carmilla_noite_21",
 nome: "Salão da Lareira, vigésima primeira madrugada",
 fundo: "salao",
 local: "salao",
 exp: "magoada",
 abertura: "Você encontra Carmilla no salão segurando uma folha arrancada de um panfleto que alguém pregou na ponte: um desenho tosco de uma mulher pálida sob a lua e um aviso assinado pelo médico do povoado.",
 fala1: {
 "1": "Olhe como me desenham. Um monstro sem rosto para assustar crianças. É assim que você também me vê quando o cansaço aperta?",
 "3": "Eu sei o que sou, mas ver isso pregado na margem do meu próprio lago ainda acende uma raiva antiga. Diga-me a verdade: você já pensou em se juntar a eles?",
 "5": "Eles podem queimar o vale inteiro se quiserem. Só me diga que não vai olhar para mim com os olhos deles.",
 },
 pergunta1: "O papel treme levemente entre os dedos dela. O que você faz?",
 opcoes1: [
 { texto: "Tomar o panfleto das mãos dela e jogá-lo nas brasas da lareira", efeitos: { devocao: 8, tensao: -4, flag: "queimou_panfleto" } },
 { texto: "Dizer com honestidade que ela é perigosa, mas nunca um monstro sem rosto para você", efeitos: { devocao: 6, tensao: -1 } },
 { texto: "Guardar o panfleto para estudar quem está liderando as rondas no vilarejo", efeitos: { xp: 3, devocao: 2, tensao: 2 } },
 { texto: "Responder que, se ela não caçasse nas vielas, não haveria panfletos", efeitos: { tensao: 8, devocao: -3 } },
 ],
 reacao: {
 "0": "O papel vira cinza rápida na lareira. Ela solta o ar devagar e encosta a cabeça no seu peito, desarmada.",
 "1": "Ela observa o gesto com atenção grave. A suspeita recua, dando lugar a uma calma vigilante.",
 "2": "O orgulho ferido transparece no olhar frio. Ela afasta as mãos das suas.",
 "3": "Ela larga o panfleto no chão e sobe a escadaria sem esperar qualquer réplica.",
 },
 fala2: "Nunca confie no julgamento de quem nunca caminhou no escuro.",
 });

 /* --- NOITE 22 --- */
 criarNoite({
 id: "carmilla_noite_22",
 nome: "Aposentos, vigésima segunda madrugada",
 visual: "auto",
 exp: "faminta",
 abertura: "A lua minguante afina no céu e a sede ancestral de Carmilla torna o ar dos aposentos denso e elétrico. Ela permanece sentada na borda da cama, os cabelos negros lisos caindo sobre o rosto enquanto evita olhar diretamente para o seu pescoço.",
 fala1: {
 "1": "Fique do outro lado da mesa esta noite. A lua minguante sempre deixa a minha sede mais barulhenta do que a minha razão.",
 "3": "O cheiro do seu pulso está alto demais neste quarto. Se eu pedir para você se afastar hoje, obedeça antes que eu me arrependa.",
 "5": "Você não sabe o esforço que faço para olhar para você e escolher o afeto antes da fome. Fique onde eu possa ver suas mãos.",
 },
 pergunta1: "A vulnerabilidade e o perigo se misturam no olhar dela. Como você age?",
 opcoes1: [
 { texto: "Aproximar-se sem medo e oferecer seu pulso com calma para saciá-la", efeitos: { devocao: 10, tensao: -4, vitalidade: -12, anemia: 1, sede: -3, flag: "saciada_hoje" } },
 { texto: "Respeitar o aviso dela, manter distância e conversar em voz baixa até a crise passar", efeitos: { devocao: 6, tensao: -2, xp: 2 } },
 { texto: "Usar o amuleto de ametista ou manter a lucidez firme para ancorá-la no presente", requer: { pericia: "lucidez" }, efeitos: { devocao: 7, tensao: -3, xp: 2 } },
 { texto: "Recuar até a porta e dizer que não dorme no mesmo quarto enquanto ela estiver assim", efeitos: { tensao: 7, devocao: -2 } },
 ],
 reacao: {
 "0": "A respiração febril dela desacelera aos poucos. Quando ergue o rosto, a ternura venceu a predadora.",
 "1": "Ela fecha os olhos e controla o impulso com disciplina secular, agradecendo seu respeito.",
 "2": "A distância entre vocês parece confirmar o pior medo dela: o de que você a teme no fundo.",
 "3": "Ela se levanta num salto silencioso e desaparece pelo corredor escuro antes que a vela oscile.",
 },
 fala2: "Obrigado por não fugir quando a máscara cai. Poucos ficariam.",
 });

 /* --- NOITE 23 --- */
 criarNoite({
 id: "carmilla_noite_23",
 nome: "Aposentos, vigésima terceira madrugada",
 exp: "enigmatica",
 abertura: "Na véspera do encerramento do quarto ato, uma tempestade seca ilumina a floresta com relâmpagos silenciosos. Carmilla examina o fecho do casaco de pele escuro sobre a cadeira, preparando-se para o aperto final nas vielas.",
 fala1: {
 "1": "Amanhã à noite as rondas vão dobrar antes da mudança de lua. Se ainda não tivermos a chave do Solar, teremos de buscá-la sob o nariz deles.",
 "3": "O burgomestre acha que o Solar é inexpugnável. Ele só esqueceu que você conhece as sombras deste vale quase tão bem quanto eu.",
 "5": "Falta uma semana para o eclipse. Depois do Solar, ninguém neste vale vai nos dizer onde podemos ficar.",
 },
 pergunta1: "Como você prepara o terreno para a noite decisiva nas vielas?",
 opcoes1: [
 { texto: "Revisar os itens da mochila e traçar um plano de retirada rápida", efeitos: { xp: 3, devocao: 4 } },
 { texto: "Pedir que ela prometa recuar se a ronda cercar vocês amanhã", efeitos: { devocao: 5, tensao: -1 } },
 { texto: "Dizer que, se conseguirem a chave, ela precisa diminuir o ritmo das caçadas", efeitos: { devocao: 3, tensao: 3 } },
 { texto: "Apenas deitar-se ao lado dela e guardar energia sob o som dos trovões", efeitos: { devocao: 5, vitalidade: 4 } },
 ],
 reacao: {
 "0": "Ela acompanha o plano com um sorriso sombrio e confiante, encostando a mão na sua.",
 "1": "Ela aceita o combinado com pragmatismo sereno.",
 "2": "Ela franze o cenho: promessas de cautela sempre soam como freio para quem caça há séculos.",
 "3": "Ela vira o rosto para os relâmpagos na janela, distante e impaciente.",
 },
 fala2: "Amanhã as vielas decidem se abrimos o caminho para o Solar.",
 });

 /* --- NOITE 24 (COM PERÍCIA) --- */
 criarNoite({
 id: "carmilla_noite_24",
 nome: "Aposentos, vigésima quarta madrugada (Fim do Ato IV)",
 exp: "magoada",
 pericia: true,
 abertura: "Seis noites até o eclipse. O cheiro de chuva fria e fumaça das tochas das vielas ainda paira no quarto. Carmilla tira o casaco de pele devagar e apoia as costas na parede de pedra, avaliando o que restou de confiança entre vocês após os confrontos da semana.",
 fala1: {
 "1": "Vinte e quatro noites. O vilarejo inteiro agora sabe que há algo em Karnstein. Só restam seis noites para decidirmos se saímos inteiros.",
 "3": "Vinte e quatro noites. Passamos pelas vielas e pelo medo deles. Se você ainda está aqui comigo, é porque a escolha já começou a ser feita.",
 "5": "Seis noites para o eclipse. Olhe para mim e diga que atravessamos a pior parte juntos.",
 },
 pergunta1: "No fechamento do Ato IV, qual é a sua posição diante de Carmilla?",
 opcoes1: [
 { texto: "Afirmar que está ao lado dela até o eclipse, aconteça o que acontecer no Solar", efeitos: { devocao: 8, tensao: -3, xp: 2 } },
 { texto: "Ser franco: o peso das caçadas machuca, mas você não vai abandoná-la", efeitos: { devocao: 6, tensao: -1, xp: 2 } },
 { texto: "Dizer que o único foco agora é conseguir o salvo-conduto e encerrar o ciclo", efeitos: { devocao: 2, tensao: 3, xp: 2 } },
 { texto: "Admitir que a tensão entre vocês chegou perto do limite", efeitos: { tensao: 6, devocao: -2 } },
 ],
 reacao: {
 "0": "Ela se aproxima e entrelaça os dedos frios nos seus, com a expressão aliviada de quem não precisa mais lutar sozinha.",
 "1": "Ela assente com seriedade. O pacto segue firme rumo à última semana.",
 "2": "Ela mantém a distância de dois passos, os olhos estreitos medindo cada intenção sua.",
 "3": "O silêncio final do quarto ato é gelado. Ela se recolhe sem tocar em você.",
 },
 fala2: "Amanhã abrimos o último ato. Que o Solar nos dê o que falta.",
 });

 /* ================= ATO V — VOTO DO ECLIPSE (25–29) ===================== */

 /* --- NOITE 25 --- */
 criarNoite({
 id: "carmilla_noite_25",
 nome: "Aposentos, vigésima quinta madrugada",
 exp: "serena",
 abertura: "Cinco noites para o eclipse. A lua começa a ganhar um halo pálido através da névoa rarefeita. Carmilla traz duas taças de vinho antigo e pousa ambas sobre a escrivaninha — pela primeira vez, não como disfarce, mas como ritual de celebração silenciosa.",
 fala1: {
 "1": "Vinte e cinco noites. Se conseguirmos entrar no Solar, a estrada além da ponte voltará a ser uma opção real.",
 "3": "Cinco noites restantes. Nunca pensei que chegaria à última semana de um ciclo lunar desejando que o tempo andasse mais devagar.",
 "5": "Cinco noites para o eclipse. Se você decidir ficar comigo, não haverá mais pressa, nem névoa, nem despedida.",
 },
 pergunta1: "Sob o brilho do halo lunar, como você responde?",
 opcoes1: [
 { texto: "Erguer a taça à eternidade e ao encontro improvável na floresta", efeitos: { devocao: 8, tensao: -3, flag: "brinde_noite25" } },
 { texto: "Brindar à sobrevivência dos dois até o trigésimo amanhecer", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Perguntar o que realmente acontece se você escolher ficar com ela para sempre", efeitos: { devocao: 6, xp: 2, flag: "perguntou_eternidade" } },
 { texto: "Recusar o brinde e lembrar que os vigias do Solar ainda são uma ameaça", efeitos: { tensao: 5 } },
 ],
 reacao: {
 "0": "Ela toca a borda da sua taça com a dela. O som cristalino ecoa pelo quarto como um voto antecipado.",
 "1": "Ela sorri de leve, serena e atenta aos detalhes que ainda faltam resolver.",
 "2": "Ela pousa a taça sem brindar. A incerteza pesa mais perto do fim.",
 "3": "Ela se afasta da mesa em silêncio, fechando o rosto para a última semana.",
 },
 fala2: "Cada passo agora ecoa no trigésimo amanhecer.",
 });

 /* --- NOITE 26 --- */
 criarNoite({
 id: "carmilla_noite_26",
 nome: "Salão da Lareira, vigésima sexta madrugada",
 fundo: "salao",
 local: "salao",
 exp: "enigmatica",
 abertura: "No salão silencioso, você abre os documentos e anotações recolhidos sobre o Solar do Burgomestre. O fogo alto da lareira projeta sombras longas das estantes e da silhueta esguia de Carmilla.",
 fala1: {
 "1": "O burgomestre guarda cavalos descansados e o salvo-conduto na cocheira. Sem isso, atravessar o vale sob vigilância será um salto no escuro.",
 "3": "Quatro noites. Seja para partirmos juntos ou para garantir sua passagem segura, o Solar guarda a última peça.",
 "5": "Quatro noites. Diga-me o que você deseja no fim deste caminho e eu farei o castelo inteiro se dobrar a isso.",
 },
 pergunta1: "Com quatro noites pela frente, qual plano você prioriza?",
 opcoes1: [
 { texto: "Focar em obter o salvo-conduto sem levantar o vilarejo inteiro", efeitos: { devocao: 5, xp: 3 } },
 { texto: "Dizer que o único plano que importa é não deixar os caçadores chegarem a ela", efeitos: { devocao: 8, tensao: -2 } },
 { texto: "Oferecer sangue hoje para que ela tenha força total nas incursões finais", efeitos: { devocao: 9, tensao: -3, vitalidade: -10, anemia: 1, sede: -2, flag: "saciada_hoje" } },
 { texto: "Falar abertamente sobre ir embora sozinho assim que a ponte abrir", efeitos: { tensao: 9, devocao: -3 } },
 ],
 reacao: {
 "0": "Ela segura seu rosto entre as palmas frias, o olhar cheio de uma calma rara e luminosa.",
 "1": "Ela concorda com precisão: os dois já falam a mesma língua diante do perigo.",
 "2": "O rosto dela fica pálido de mágoa contida, mas ela não implora.",
 "3": "A frieza secular retorna inteira. Ela deixa o salão sem olhar para o fogo.",
 },
 fala2: "Quatro noites. Não deixe nada inacabado.",
 });

 /* --- NOITE 27 --- */
 criarNoite({
 id: "carmilla_noite_27",
 nome: "Aposentos, vigésima sétima madrugada",
 exp: "vulneravel",
 abertura: "Três noites até o eclipse. A chuva cessou de vez, deixando um frio límpido que faz as estrelas aparecerem sobre as torres de Karnstein. Carmilla senta-se no chão junto à janela, abraçando os joelhos sob a camisola clara.",
 fala1: {
 "1": "Você já percebeu como o castelo parece mais silencioso quando a névoa começa a recuar? É como se a casa soubesse que o hóspede está perto da porta.",
 "3": "Se eu pedir uma coisa egoísta — que você deixe alguma lembrança sua neste quarto, mesmo se partir — você acharia absurdo?",
 "5": "Eu nunca pedi para ninguém ficar. Com você, o pedido já saiu dos meus olhos há dias.",
 },
 pergunta1: "A três noites do fim, o que você deixa com ela?",
 opcoes1: [
 { texto: "Deixar seu leitor portátil de darkwave nas mãos dela — ou prometer ouvir juntos para sempre", efeitos: { devocao: 8, tensao: -3, flag: "deixou_darkwave" } },
 { texto: "Sentar-se no chão ao lado dela e encostar a cabeça na dela em silêncio", efeitos: { devocao: 7, tensao: -2 } },
 { texto: "Dizer que, mesmo que parta ao amanhecer, o caminho de volta ficará guardado", efeitos: { devocao: 5 } },
 { texto: "Responder que lembranças não apagam o preço das noites no vilarejo", efeitos: { tensao: 7, devocao: -2 } },
 ],
 reacao: {
 "0": "Ela aperta o objeto ou a sua mão contra o peito, os olhos escuros brilhando sob a luz das estrelas.",
 "1": "Ela apoia a bochecha fria no seu ombro, em paz com o silêncio.",
 "2": "Ela solta os joelhos e se levanta com rigidez aristocrática, recolhendo a emoção.",
 "3": "Ela vira o rosto para as estrelas e não diz mais nenhuma palavra até o amanhecer.",
 },
 fala2: "Três noites. O relógio do vale já começou a contar por nós.",
 });

 /* --- NOITE 28 --- */
 criarNoite({
 id: "carmilla_noite_28",
 nome: "Aposentos, vigésima oitava madrugada",
 exp: "devastada",
 abertura: "Tochas se movem em fila ao longo da estrada do outro lado do lago: os vigias do burgomestre estão testando a ponte de pedra enquanto a névoa recua. Carmilla observa a cena da janela, imóvel, a silhueta fina recortada pelo luar.",
 fala1: {
 "1": "Eles estão medindo a névoa. No trigésimo amanhecer, assim que a ponte secar, o médico e os homens do Solar vão atravessar.",
 "3": "Eles vêm com aço e fogo quando o sol subir. Eu já sobrevivi a cercos piores — mas nunca tive alguém dentro destas paredes que eu precisasse proteger.",
 "5": "Não vou deixar que toquem em você. Se precisar, enfrento a margem inteira antes que a primeira tocha alcance o jardim.",
 },
 pergunta1: "As tochas distantes refletem na água negra. Como você reage?",
 opcoes1: [
 { texto: "Abraçá-la por trás junto à janela e dizer que ninguém atravessa sem passar pelos dois", efeitos: { devocao: 8, tensao: -3 } },
 { texto: "Conferir os preparativos e garantir que a vitalidade e os itens estejam prontos", efeitos: { xp: 3, vitalidade: 4, devocao: 4 } },
 { texto: "Oferecer seu sangue pela última vez antes do eclipse para mantê-la no auge das forças", efeitos: { devocao: 9, tensao: -3, vitalidade: -10, anemia: 1, sede: -3, flag: "saciada_hoje" } },
 { texto: "Dizer que o cerco é consequência direta da sede dela e que você não vai morrer por Karnstein", efeitos: { tensao: 10, devocao: -3 } },
 ],
 reacao: {
 "0": "Ela cobre suas mãos com as dela e respira fundo. O medo cede lugar à determinação serena.",
 "1": "Ela concorda com um aceno firme, voltando o olhar afiado para a ponte.",
 "2": "O olhar dela escurece com uma mistura de dor e orgulho ferido.",
 "3": "Ela se afasta da janela com frieza cortante: se for preciso lutar sozinha, ela já sabe como fazer.",
 },
 fala2: "Amanhã é a véspera. Durma com a mente limpa.",
 });

 /* --- NOITE 29 --- */
 criarNoite({
 id: "carmilla_noite_29",
 nome: "Aposentos, vigésima nona madrugada (Véspera do Eclipse)",
 exp: "serena",
 abertura: "Véspera do trigésimo amanhecer. O silêncio em Karnstein é absoluto: nem vento, nem chuva, apenas o brilho prateado de uma lua cheia imensa prestes a entrar em eclipse amanhã. Carmilla entra nos aposentos sem pressa, os cabelos negros lisos soltos sobre a camisola clara.",
 fala1: {
 "1": "Amanhã termina o ciclo. Vinte e nove noites se passaram desde que a chuva trouxe você ao meu portão.",
 "3": "Vinte e nove noites. Amanhã a ponte se abre e o eclipse fecha o céu. Tudo o que escondemos ou construímos vai ficar diante de nós sem disfarce.",
 "5": "Amanhã é a nossa noite. Se esta for a última madrugada em que você dorme como mortal neste quarto, quero ficar acordada olhando você até o clarão chegar.",
 },
 pergunta1: "Na véspera do eclipse, qual é o seu último gesto antes do trigésimo dia?",
 opcoes1: [
 { texto: "Puxá-la para perto e passar a madrugada acordado com ela, sem palavras", efeitos: { devocao: 9, tensao: -4, flag: "vigilia_vespera" } },
 { texto: "Confirmar os últimos detalhes do salvo-conduto ou do voto para amanhã", efeitos: { devocao: 5, xp: 3, vitalidade: 4 } },
 { texto: "Agradecer por todas as noites em Karnstein, qualquer que seja o amanhecer", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Arrumar a mochila em silêncio, pronto para partir ao primeiro sinal da ponte livre", efeitos: { tensao: 6, devocao: -2 } },
 ],
 reacao: {
 "0": "Ela repousa a cabeça no seu ombro sob o luar imóvel. Pela primeira vez em séculos, a madrugada não parece curta nem solitária.",
 "1": "Ela permanece ao seu lado com serenidade melancólica, pronta para a decisão de amanhã.",
 "2": "Ela observa sua mochila pronta sem dizer nada, guardando a mágoa atrás de um olhar imóvel.",
 "3": "A distância entre vocês é total. Ela atravessa a porta sem olhar para trás uma última vez.",
 },
 fala2: "Quando acordar, será a trigésima noite. Encontre-me no que o eclipse nos reservar.",
 });
})();
