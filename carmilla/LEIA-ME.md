# Karnstein — Trinta Noites com Carmilla (Versão Completa v1.1)

Visual novel romântica gótica em HTML, CSS e JavaScript puros, com estética retrô PC-98 e execução local via `file://` (sem servidor ou `fetch`).

## Como jogar
1. Extraia `karnstein-completo.zip`.
2. Abra `kvn/index.html` diretamente no navegador.
3. Controles: **Clique / Enter** avança · **1–9** escolhe · **Esc** abre/fecha o menu.

## Conteúdo incluído
- **Campanha completa de 30 noites:** prólogo na floresta, 12 âncoras dos cinco atos (`campanha.js`), madrugadas guiadas 01 a 30 (`campanha.js` + `noites2.js`), 4 viradas de Devoção (`viradas.js`), 6 perícias e 6 desfechos terminais (`rotas.js`).
- **Baralhos expandidos:** 19 eventos do domínio de Karnstein + 6 conversas íntimas + coletas de socorro (`eventos.js`) e 12 eventos nos 3 locais de caça do vilarejo — Taverna da Encruzilhada, Vielas do Vilarejo e Solar do Burgomestre (`eventos2.js`).
- **Artes prontas em `kvn/pic/kvn/`:**
  - Todos os **11 cenários** em estética PC-98.
  - **12 sprites internos** de Carmilla (camisola) com transparência RGBA (312 px).
  - **8 sprites externos** de Carmilla (casaco de pele) com transparência RGBA (312 px): `neutra`, `enigmatica`, `irritada`, `vulneravel`, `devastada`, `sorriso_sombrio`, `encantada` e `serena`. Para as 4 expressões externas restantes (`magoada`, `predadora`, `languida`, `faminta`), o motor faz recuo automático para `carmilla_ext_neutra.png` sem erros.
- **Originais e utilitários:** artes originais preservadas em `kvn/arte/originais/`, script de recorte em `kvn/build/arte.py`, conversor PC-98 em `pc98 script/pc98_converter.py` (cenários: 16 cores, dither 38, Bayer 4; sprites: 24 cores, dither 22, Bayer 2, alfa preservado) e simulador determinístico em `kvn/build/simular.js`.

## Validação determinística
```bash
node build/simular.js 500
```
