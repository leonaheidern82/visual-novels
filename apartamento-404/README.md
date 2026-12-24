# Apartamento 404 — Visual Novel Local

*Visual novel* de drama psicológico realista e intimista desenvolvida em **HTML5, CSS3 e JavaScript vanilla**, projetada para execução 100% offline diretamente no navegador (sem servidor, sem build e sem dependências externas).

## Como Jogar Localmente
1. Extraia todos os arquivos desta pasta mantendo a estrutura de diretórios (`css/` e `js/`).
2. Dê um duplo clique em `index.html` para abrir no seu navegador (Chrome, Edge, Firefox ou Safari).
3. O progresso é salvo automaticamente no `localStorage` do navegador (Auto-Save) e pode ser gerenciado em **Salvar / Carregar** (6 slots manuais + exportação/importação em código de texto).

## Estrutura do Projeto
```text
apartamento-404-final/
├── index.html                  # Interface principal, HUD, palco e modais
├── css/
│   ├── reset.css               # Normalização
│   ├── theme.css               # Paleta gótica intimista e botões
│   ├── layout.css              # Grid principal, caixa de diálogo e modais
│   └── placeholders.css        # Atmosferas de cenário e silhueta dinâmica de Olga
├── js/
│   ├── core/
│   │   ├── state.js            # Estado global e constantes
│   │   ├── saveSystem.js       # 6 slots manuais, Auto-Save e backup Base64
│   │   └── engine.js           # Motor de cenas, escolhas condicionais e finais
│   ├── systems/
│   │   ├── olgaPsychology.js   # Confiança, afeição, estabilidade, crises e desbloqueios
│   │   ├── shopAndGifts.js     # Compras, inventário e presentes contextuais
│   │   └── timeAndAction.js    # Loop de 30 dias (Manhã/Tarde/Noite) e rotina
│   ├── data/
│   │   ├── locations.js        # 9 cenários cotidianos e requisitos de acesso
│   │   ├── items.js            # Catálogo do Supermercado, Farmácia e Cafeteria
│   │   ├── knowledge.js        # Catálogo de pistas do Diário de Observações
│   │   ├── scenes_intro.js     # Primeiros contatos no corredor
│   │   ├── scenes_daily.js     # Cenas cotidianas, Apt. 404, Telhado, Cafeteria e Terapeuta
│   │   ├── scenes_crises.js    # Intervenções em crises emocionais
│   │   └── scenes_endings.js   # Os 5 finais da história
│   └── main.js                 # Renderização DOM e eventos de interface
└── README.md
```

## Como Expandir o Roteiro
Para adicionar novas cenas, basta criar uma nova entrada em `window.VN_SCENES["id_da_cena"]` em qualquer arquivo `js/data/scenes_*.js` seguindo o formato de `steps` e `choices`, e referenciar o ID em `js/systems/timeAndAction.js`.
