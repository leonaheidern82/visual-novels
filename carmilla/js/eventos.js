/* ============================================================================
 KARNSTEIN — TRINTA NOITES COM CARMILLA
 Baralho expandido do Domínio de Karnstein (7 ambientes: aposentos, salao,
 jardim, lago, estufa, boticario, biblioteca), conversas íntimas com Carmilla,
 coletas de socorro (evt_vazia_*) e cenas de sabor (evt_flavor_*).

 Regras de design:
 - Toda escolha possui ao menos uma opção viável sem requisito.
 - Opções de risco vêm acompanhadas de caminho seguro por item, perícia ou
 cautela. Nenhuma morte depende de sorte.
 - Interiores do castelo usam automaticamente camisola; externos (jardim,
 lago) usam casaco de pele escuro via motor.js.
 ============================================================================ */

(function () {
 const C = DADOS.cenas;
 DADOS.eventos = DADOS.eventos || [];

 function ev(def, passos) {
 const amb = DADOS.ambientes[def.local];
 passos = passos.concat(def.local != null ? [{ vai: "hub_" + def.local }] : [{ vaiHub: true }]);
 C[def.id] = {
 fundo: def.fundo || (amb ? amb.fundo : "aposentos"),
 nome: def.nome || (amb ? amb.nome : ""),
 expressao: def.expressao || "neutra",
 visual: def.visual,
 personagem: def.personagem,
 passos: passos,
 };
 DADOS.eventos.push({
 id: def.id,
 local: def.local,
 tipo: def.tipo || "explorar",
 atos: def.atos || [1, 2, 3, 4, 5],
 titulo: def.titulo,
 requer: def.requer,
 exigeFlags: def.exigeFlags,
 excluiFlags: def.excluiFlags,
 });
 }

 /* ================= APOSENTOS DE HÓSPEDES =============================== */

 ev({ id: "evt_aposentos_bau", local: "aposentos", tipo: "vasculhar", atos: [1, 2, 3, 4, 5], titulo: "Baú de viagem esquecido", expressao: "enigmatica" }, [
 { narrador: "Sob o dossel da cama, um baú forrado de veludo desbotado guarda pertences de um hóspede antigo: uma capa escura pesada, quase intacta, e um pequeno espelho de bolso com moldura de prata oxidada." },
 { fala: "carmilla", expressao: "enigmatica", texto: "Pode ficar com a capa. Quanto ao espelho... se pretende guardá-lo, lembre-se de que ele só vai devolver o seu rosto.", porEstagio: {
 "1": "Pode ficar com a capa. Quanto ao espelho... se pretende guardá-lo, lembre-se de que ele só vai devolver o seu rosto.",
 "3": "A capa combina com o seu sobretudo. E o espelho... bem, agora você já sabe por que ele dormia no fundo do baú.",
 "5": "Use a capa quando sair comigo na névoa. Quero que o frio do vale fique longe de você.",
 } },
 { escolha: "O que você recolhe do baú?", opcoes: [
 { texto: "Ficar com a capa escura e o espelho de bolso", efeitos: { capa_escura: 1, espelho_bolso: 1, xp: 2, devocao: 2 } },
 { texto: "Levar apenas a capa e deixar o espelho virado para baixo por respeito", efeitos: { capa_escura: 1, devocao: 5, tensao: -2, xp: 1 } },
 { texto: "Procurar mantimentos ou velas no fundo falso do baú", efeitos: { calor: 2, pao_centeio: 1 } },
 ] },
 ]);

 ev({ id: "evt_aposentos_caderno", local: "aposentos", tipo: "explorar", atos: [1, 2, 3], titulo: "Anotações na janela gótica", expressao: "neutra" }, [
 { narrador: "Você organiza a mesa sob o candelabro e encontra, entalhadas na madeira do peitoril, marcas finas de contagem — trinta riscos curtos feitos por alguém que esperou a névoa recuar há muitas décadas." },
 { fala: "carmilla", expressao: "vulneravel", texto: "Os mortais sempre contam os dias como quem paga uma pena. Você é o primeiro que parece mais interessado na casa do que no calendário." },
 { escolha: "Como você reage à descoberta no peitoril?", opcoes: [
 { texto: "Dizer que o castelo tem uma beleza que o mundo lá fora perdeu", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Examinar as marcas com atenção para entender o ciclo da névoa", efeitos: { xp: 3, devocao: 2 } },
 { texto: "Perguntar o que aconteceu com quem fez os trinta riscos", efeitos: { tensao: 4, xp: 2 } },
 ] },
 ]);

 /* ================= SALÃO DA LAREIRA ==================================== */

 ev({ id: "evt_salao_lareira", local: "salao", tipo: "explorar", atos: [1, 2, 3, 4, 5], titulo: "Brasas da lareira", expressao: "neutra" }, [
 { narrador: "A lareira monumental acumula cinzas antigas, mas a chaminé de pedra ainda puxa o ar seco da noite. Perto da lenheira, toras antigas de carvalho bem seco aguardam chama." },
 { fala: "carmilla", expressao: "sorriso_sombrio", texto: "Eu não preciso do fogo, mas gosto de ver a luz âmbar devolver cor às suas mãos quando você entra da chuva." },
 { escolha: "O que você faz na lareira?", opcoes: [
 { texto: "Restaurar o fogo principal com método (garante calor extra toda madrugada)", efeitos: { calor: 2, lenha_nobre: 1, xp: 2, flag: "lareira_acesa", devocao: 3 } },
 { texto: "Recolher velas de cera intactas nos aparadores", efeitos: { calor: 3 } },
 ] },
 ]);

 ev({ id: "evt_salao_adega", local: "salao", tipo: "vasculhar", atos: [1, 2, 3, 4, 5], titulo: "Aparador de vinhos e despensa", expressao: "enigmatica" }, [
 { narrador: "Atrás de uma porta discreta sob a escada do salão, uma pequena despensa fria guarda garrafas lacradas de vinho antigo de Karnstein, pão de centeio embrulhado em linho e carnes curadas." },
 { escolha: "O que você separa para a mochila?", opcoes: [
 { texto: "Levar garrafas de vinho antigo e pão de centeio", efeitos: { vinho_antigo: 2, pao_centeio: 1, provisoes: 1 } },
 { texto: "Pegar a carne defumada bem preservada", efeitos: { caca_fria: 1, provisoes: 2 } },
 { texto: "Examinar o molho de chaves pendurado atrás da porta", requer: { pericia: "erudicao_oculta" }, efeitos: { chave_mestra: 1, provisoes: 1, xp: 2 } },
 ] },
 ]);

 ev({ id: "evt_salao_chave_mestra", local: "salao", tipo: "vasculhar", atos: [2, 3, 4, 5], titulo: "Gaveta secreta do aparador", expressao: "neutra", excluiFlags: ["achou_chave_mestra"] }, [
 { narrador: "Ao deslizar um painel solto no aparador de nogueira, um estalo metálico revela uma chave mestra de ferro forjado envolta em feltro vermelho, junto a velas grossas de sebo." },
 { escolha: "O que você guarda?", opcoes: [
 { texto: "Guardar a chave mestra e as velas", efeitos: { chave_mestra: 1, calor: 2, xp: 2, flag: "achou_chave_mestra" } },
 { texto: "Mostrar a chave a Carmilla antes de guardá-la", efeitos: { chave_mestra: 1, devocao: 4, tensao: -2, flag: "achou_chave_mestra" } },
 ] },
 ]);

 /* ================= JARDIM DE ESPINHEIROS =============================== */

 ev({ id: "evt_jardim_rosas", local: "jardim", tipo: "explorar", atos: [1, 2, 3, 4, 5], titulo: "Roseiras negras sob o luar", expressao: "encantada" }, [
 { narrador: "As roseiras selvagens tomaram a grade de ferro do pátio. As pétalas são de um carmim tão escuro que parecem negras à luz prateada. Carmilla caminha entre os espinhos com o casaco de pele escuro fechado até o queixo." },
 { fala: "carmilla", expressao: "sorriso_sombrio", texto: "Elas florescem melhor no frio. Gente que gosta de sol nunca entende plantas que preferem a geada.", porEstagio: {
 "1": "Elas florescem melhor no frio. Gente que gosta de sol nunca entende plantas que preferem a geada.",
 "3": "Olhe para esta. Quase da cor do seu sobretudo. Se cortar o dedo no espinho, não me culpe pelo cheiro.",
 "5": "Antes eu caminhava aqui sozinha. Agora até os espinhos parecem menos hostis quando você vai ao meu lado.",
 } },
 { escolha: "Diante das roseiras escuras, o que você faz?", opcoes: [
 { texto: "Colher uma rosa com cuidado e entregá-la a Carmilla", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Colher frutas silvestres e ervas na borda do muro", efeitos: { frutas_bosque: 2, xp: 1 } },
 { texto: "Usar conhecimento botânico para recolher ervas medicinais sem se ferir", requer: { pericia: "botanica_noturna" }, efeitos: { frutas_bosque: 2, infusao_valeriana: 1, xp: 2 } },
 ] },
 ]);

 ev({ id: "evt_jardim_estatua", local: "jardim", tipo: "vasculhar", atos: [1, 2, 3, 4, 5], titulo: "A estátua coberta de musgo", expressao: "enigmatica" }, [
 { narrador: "Na base rachada de uma estátua de anjo sem rosto, você encontra uma corda de cânhamo enrolada dentro de uma caixa de jardinagem e um cordão com um pequeno amuleto de ametista." },
 { escolha: "O que você leva consigo?", opcoes: [
 { texto: "Recolher a corda de cânhamo e o amuleto de ametista", efeitos: { corda_canhamo: 1, amuleto_ametista: 1, xp: 2 } },
 { texto: "Levar a corda e recolher lenha seca sob a arcada", efeitos: { corda_canhamo: 1, calor: 2 } },
 ] },
 ]);

 /* ================= ORLA DO LAGO SOMBRIO ================================ */

 ev({ id: "evt_lago_ponte", local: "lago", tipo: "explorar", atos: [1, 2, 3, 4, 5], titulo: "Os arcos da ponte partida", expressao: "neutra" }, [
 { narrador: "A névoa desliza rente às águas paradas do lago. Você caminha até a borda dos arcos rompidos da ponte; o vento traz o latido distante de cães do vilarejo do outro lado da margem." },
 { fala: "carmilla", expressao: "enigmatica", texto: "A pedra cede quando a água sobe no degelo, mas existe uma passagem rasa entre os juncos que só se abre na metade do ciclo lunar." },
 { escolha: "O que você faz na margem?", opcoes: [
 { texto: "Estudar a passagem entre os juncos e anotar as marés no diário", efeitos: { xp: 3, devocao: 2 } },
 { texto: "Ficar ao lado dela observando o reflexo da lua na água negra", efeitos: { devocao: 5, tensao: -2 } },
 { texto: "Testar a firmeza das pedras molhadas apesar do frio", efeitos: { calor: -1, xp: 2, calafrio: 1 } },
 ] },
 ]);

 ev({ id: "evt_lago_margem", local: "lago", tipo: "vasculhar", atos: [1, 2, 3, 4, 5], titulo: "Barco encalhado nos juncos", expressao: "neutra" }, [
 { narrador: "Meio submerso entre os juncos, um bote de madeira abandonado há anos guarda uma lanterna velha, corda seca sob a tábua do banco e uma bolsa impermeável com provisões." },
 { escolha: "O que você recupera do bote?", opcoes: [
 { texto: "Retirar as provisões preservadas e a corda", efeitos: { provisoes: 2, corda_canhamo: 1 } },
 { texto: "Recolher madeira seca do casco para fogueira e velas", efeitos: { calor: 3 } },
 { texto: "Vasculhar com cautela para não molhar as botas na água gelada", requer: { pericia: "lucidez" }, efeitos: { provisoes: 2, calor: 2, xp: 2 } },
 ] },
 ]);

 /* ================= ESTUFA E FONTE ANTIGA =============================== */

 ev({ id: "evt_estufa_ervas", local: "estufa", tipo: "explorar", atos: [1, 2, 3, 4, 5], titulo: "Canteiros de valeriana sob vidro", expressao: "serena" }, [
 { narrador: "O vidro quebrado da estufa deixa o luar banhar a fonte de mármore. Ao redor da água corrente crescem ramos viçosos de valeriana, hortelã brava e amoras escuras que resistiram ao inverno." },
 { fala: "carmilla", expressao: "neutra", texto: "Minha mãe cultivava essas ervas para acalmar insônias. Se os sonhos deste castelo pesarem nos seus ombros, faça uma infusão." },
 { escolha: "O que você colhe na estufa?", opcoes: [
 { texto: "Colher valeriana para infusões e frutas frescas", efeitos: { infusao_valeriana: 2, frutas_bosque: 2, xp: 2 } },
 { texto: "Colher com técnica botânica para dobrar o rendimento", requer: { pericia: "botanica_noturna" }, efeitos: { infusao_valeriana: 2, frutas_bosque: 3, provisoes: 1, xp: 3 } },
 ] },
 ]);

 /* ================= BOTICÁRIO ALQUÍMICO ================================= */

 ev({ id: "evt_boticario_tonicos", local: "boticario", tipo: "vasculhar", atos: [2, 3, 4, 5], titulo: "Prateleira de ferro e valeriana", expressao: "neutra" }, [
 { narrador: "Entre frascos selados em cera preta e rótulos em latim, você encontra tônicos de ferro bem conservados, rolos de bandagens de linho e elixires contra febre." },
 { escolha: "O que você recolhe do armário?", opcoes: [
 { texto: "Levar tônicos de ferro contra anemia e bandagens", efeitos: { tonico_ferro: 2, bandagens_linho: 2, xp: 2 } },
 { texto: "Separar elixires quentes e sais aromáticos", efeitos: { elixir_quente: 2, sais_aromaticos: 1, xp: 1 } },
 { texto: "Preparar uma dose concentrada usando alquimia", requer: { pericia: "alquimia" }, efeitos: { tonico_ferro: 3, elixir_quente: 1, xp: 3 } },
 ] },
 ]);

 ev({ id: "evt_boticario_caderno", local: "boticario", tipo: "explorar", atos: [2, 3, 4, 5], titulo: "Tratado sobre a anemia do vale", expressao: "vulneravel" }, [
 { narrador: "Sobre a bancada de carvalho, um caderno aberto descreve os sintomas de antigos visitantes de Karnstein: palidez progressiva, torpor doce ao amanhecer e duas marcas finas quase invisíveis no pescoço." },
 { fala: "carmilla", expressao: "vulneravel", texto: "Se algum dia eu pedir demais de você, use o que está nessa prateleira. Não quero que o seu nome entre nesse caderno." },
 { escolha: "Como você responde à fala dela?", opcoes: [
 { texto: "Garantir que você sabe dosar o próprio limite e cuidar do corpo", efeitos: { devocao: 6, tensao: -2, tonico_ferro: 1 } },
 { texto: "Anotar as fórmulas de ferro e valeriana no seu diário", efeitos: { xp: 4, sais_aromaticos: 1 } },
 { texto: "Perguntar quantos visitantes já passaram por essa bancada", efeitos: { tensao: 5, xp: 2 } },
 ] },
 ]);

 /* ================= BIBLIOTECA DE KARNSTEIN ============================= */

 ev({ id: "evt_biblioteca_retrato", local: "biblioteca", tipo: "explorar", atos: [2, 3, 4, 5], titulo: "O retrato de 1698", expressao: "vulneravel" }, [
 { narrador: "Sob uma moldura escurecida está a inscrição: Mircalla, Condessa de Karnstein, 1698. Os olhos pintados há séculos são idênticos aos de Carmilla. Na gaveta abaixo, um pergaminho traz a planta arquitetônica do castelo e das trilhas do vale." },
 { fala: "carmilla", expressao: "enigmatica", texto: "Anagramas são uma vaidade antiga. Agora você sabe o que os outros só descobrem tarde demais." },
 { escolha: "Como você reage?", opcoes: [
 { texto: "Guardar a miniatura e a planta, dizendo que isso não afasta você", efeitos: { devocao: 7, miniatura_mircalla: 1, planta_castelo: 1, xp: 3 } },
 { texto: "Levar a planta do castelo e exigir a verdade sobre o vilarejo", efeitos: { tensao: 5, planta_castelo: 1, xp: 3 } },
 ] },
 ]);

 ev({ id: "evt_biblioteca_estante", local: "biblioteca", tipo: "vasculhar", atos: [2, 3, 4, 5], titulo: "Estante trancada de crônicas", expressao: "enigmatica" }, [
 { narrador: "Uma vitrine de madeira escura protege crônicas do vilarejo vizinho, cartas de antigos burgomestres e uma partitura de cravo com dedicatória apagada." },
 { escolha: "Como você examina a vitrine?", opcoes: [
 { texto: "Abrir sem ruído com a chave mestra e recolher as cartas e a partitura", requer: { chave_mestra: 1 }, efeitos: { partitura_cravo: 1, xp: 4, devocao: 4 } },
 { texto: "Ler as anotações em latim através do vidro", requer: { pericia: "erudicao_oculta" }, efeitos: { xp: 4, devocao: 3 } },
 { texto: "Recolher velas intactas e livros soltos na escrivaninha próxima", efeitos: { calor: 2, xp: 2 } },
 ] },
 ]);

 /* ================= CONVERSAS COM CARMILLA (local: null) ================ */

 ev({ id: "conv_darkwave", local: null, tipo: "conversa", atos: [1, 2, 3, 4, 5], titulo: "Conversa sobre o século", expressao: "encantada" }, [
 { fala: "carmilla", expressao: "encantada", texto: "Vocês vestem preto por escolha e ouvem canções sobre ruínas e cemitérios. No meu tempo, o luto era obrigação; em você, parece devoção." },
 { escolha: "Responder a Carmilla:", opcoes: [
 { texto: "Dizer que o escuro sempre pareceu mais honesto que o dia", efeitos: { devocao: 5, xp: 1 } },
 { texto: "Brincar que ela é a aristocrata gótica original", efeitos: { devocao: 4, tensao: -2 } },
 { texto: "Colocar os fones dela por um minuto para ouvir uma linha de baixo post-punk", requer: { leitor_darkwave: 1 }, efeitos: { devocao: 7, tensao: -3, xp: 2 } },
 ] },
 ]);

 ev({ id: "conv_frio_pele", local: null, tipo: "conversa", atos: [1, 2, 3, 4, 5], titulo: "Sobre o frio e o calor", expressao: "enigmatica" }, [
 { fala: "carmilla", expressao: "enigmatica", texto: "Você não recua quando minha mão encosta na sua. A maioria das pessoas sente o frio da minha pele e inventa uma desculpa para sair do cômodo." },
 { escolha: "O que você diz?", opcoes: [
 { texto: "Segurar a mão dela de propósito e dizer que já se acostumou ao frio", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Perguntar se ela ainda se lembra de como era sentir calor próprio", efeitos: { devocao: 5, xp: 2 } },
 { texto: "Responder com ironia que seu café costuma esfriar mais rápido do que ela", efeitos: { devocao: 4, tensao: -1 } },
 ] },
 ]);

 ev({ id: "conv_espelho_bolso", local: null, tipo: "conversa", atos: [2, 3, 4, 5], titulo: "O vidro sem reflexo", expressao: "vulneravel", requer: { espelho_bolso: 1 } }, [
 { narrador: "Você gira o pequeno espelho de prata entre os dedos. Carmilla acompanha o movimento sem raiva, apenas com uma curiosidade melancólica." },
 { fala: "carmilla", expressao: "vulneravel", texto: "Há trezentos anos não vejo meu próprio rosto. Às vezes me pergunto se continuo igual ao retrato da biblioteca, ou se apenas os olhos dos outros me mantêm inteira." },
 { escolha: "Como você responde?", opcoes: [
 { texto: "Descrever com calma os cabelos negros lisos e a palidez dela — ser o espelho que o vidro nega", efeitos: { devocao: 8, tensao: -3, xp: 2 } },
 { texto: "Dizer que ela é muito mais viva do que qualquer retrato em óleo", efeitos: { devocao: 6 } },
 { texto: "Usar empatia sombria para perguntar o que ela mais teme esquecer de si mesma", requer: { pericia: "empatia_sombria" }, efeitos: { devocao: 9, tensao: -4, xp: 3 } },
 ] },
 ]);

 ev({ id: "conv_solidão_seculos", local: null, tipo: "conversa", atos: [3, 4, 5], titulo: "O peso dos séculos", expressao: "vulneravel" }, [
 { fala: "carmilla", expressao: "vulneravel", texto: "Quando você atravessa décadas sem envelhecer, aprende a não decorar nomes demais. Todo nome vira lápide cedo ou tarde. O problema é que eu já decorei o seu." },
 { escolha: "O que você responde?", opcoes: [
 { texto: "Dizer que não tem pressa de virar apenas uma memória antiga", efeitos: { devocao: 7, tensao: -2 } },
 { texto: "Ouvir em silêncio e encostar o ombro no dela", efeitos: { devocao: 5, tensao: -2 } },
 { texto: "Perguntar se ela já transformou alguém para não ficar sozinha", efeitos: { devocao: 4, tensao: 3, xp: 2 } },
 ] },
 ]);

 ev({ id: "conv_limites_caca", local: null, tipo: "conversa", atos: [3, 4, 5], titulo: "Sobre a sede e os limites", expressao: "predadora" }, [
 { fala: "carmilla", expressao: "predadora", texto: "Você me acompanha até o vilarejo, mas ainda mede cada gesto meu com uma régua que eu não entendo por inteiro. Diga-me: o que você espera de mim?" },
 { escolha: "Sua resposta franca:", opcoes: [
 { texto: "Dizer que não pede perfeição — apenas honestidade entre os dois", efeitos: { devocao: 6, tensao: -3 } },
 { texto: "Responder que aceita a natureza dela, desde que você também tenha voz nas escolhas", efeitos: { devocao: 5, tensao: -1 } },
 { texto: "Dizer que preferiria vê-la depender apenas de você, não das vítimas do vilarejo", efeitos: { devocao: 7, tensao: 2 } },
 { texto: "Afirmar que cada ataque no povoado coloca os dois em risco desnecessário", efeitos: { tensao: 5, xp: 2 } },
 ] },
 ]);

 ev({ id: "conv_futuro_moderno", local: null, tipo: "conversa", atos: [4, 5], titulo: "Cidades que não dormem", expressao: "encantada" }, [
 { fala: "carmilla", expressao: "encantada", texto: "Conte-me outra vez sobre essas cidades de hoje onde a luz nunca apaga e há casas noturnas inteiras cheias de gente vestida de preto. Você acha que eu passaria despercebida lá?" },
 { escolha: "O que você imagina com ela?", opcoes: [
 { texto: "Dizer que ela seria adorada — e que você gostaria de mostrar esse mundo a ela", efeitos: { devocao: 8, tensao: -3, flag: "sonhou_cidade" } },
 { texto: "Rir e dizer que o casaco de pele dela chamaria atenção em qualquer clube", efeitos: { devocao: 6, tensao: -2 } },
 { texto: "Lembrá-la de que primeiro precisam atravessar o eclipse inteiros", efeitos: { devocao: 4, xp: 2 } },
 ] },
 ]);

 /* ================= COLETAS DE SOCORRO (evt_vazia_*) ==================== */

 C.evt_vazia_estufa = {
 fundo: "estufa", nome: "Estufa e Fonte Antiga", visual: "auto",
 passos: [
 { narrador: "A fonte de mármore continua límpida e constante. Você recolhe ervas frescas, frutas resistentes ao frio e água pura para garantir a noite sem risco.", efeitos: { provisoes: 2, calor: 1 } },
 { vaiHub: true },
 ],
 };

 C.evt_vazia_aposentos = {
 fundo: "aposentos", nome: "Aposentos de Hóspedes", visual: "auto",
 passos: [
 { narrador: "Entre gavetas antigas, você ainda recupera velas intactas e um pedaço de pão embrulhado.", efeitos: { calor: 1, provisoes: 1 } },
 { vaiHub: true },
 ],
 };

 C.evt_vazia_salao = {
 fundo: "salao", nome: "Salão da Lareira", visual: "auto",
 passos: [
 { narrador: "Você reúne lenha miúda junto à lareira e uma garrafa esquecida no fundo do aparador.", efeitos: { calor: 2, provisoes: 1 } },
 { vaiHub: true },
 ],
 };

 C.evt_vazia_boticario = {
 fundo: "boticario", nome: "Boticário Alquímico", visual: "auto",
 passos: [
 { narrador: "No fundo de uma caixa empoeirada, ainda resta um frasco lacrado de tônico de ferro.", efeitos: { tonico_ferro: 1 } },
 { vaiHub: true },
 ],
 };

 C.evt_vazia_generica = {
 fundo: "salao", nome: "Busca no Castelo", visual: "auto",
 passos: [
 { narrador: "Você encontra algumas velas secas e mantimentos preservados em um armário esquecido.", efeitos: { calor: 1, provisoes: 1 } },
 { vaiHub: true },
 ],
 };

 /* ================= CENAS DE SABOR (evt_flavor_*) ======================= */

 C.conv_silencio = {
 fundo: "aposentos", nome: "Silêncio compartilhado", visual: "auto",
 passos: [
 { narrador: "Vocês dividem alguns minutos sem palavras. O olhar dela repousa sobre você com uma calma que dispensa explicações." },
 { vaiHub: true },
 ],
 };

 C.evt_flavor_generica = {
 fundo: "aposentos", nome: "Ecos de Karnstein", visual: "auto",
 passos: [
 { narrador: "Apenas poeira antiga, pedra fria e o vento uivando nas torres. Nada mais a recolher por aqui." },
 { vaiHub: true },
 ],
 };
})();
