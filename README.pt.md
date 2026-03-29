# 🧩 Sudoku Solver — Visualizador de Coloração de Grafos CSP

> Um resolvedor de Sudoku interativo e educacional que modela o puzzle como um problema de **Coloração de Grafos** e o resolve usando um motor de **Problema de Satisfação de Restrições (CSP)** — com visualização do algoritmo em tempo real.

🇺🇸 [English Version](./README.md)

---

## ✨ Funcionalidades

- 🔍 **Visualização do solver em tempo real** — acompanhe o backtracking e a poda de restrições passo a passo
- 🧠 **Motor CSP com heurísticas MRV + Forward Checking** rodando em um Web Worker dedicado
- 🕸️ **Visão de grafo** — veja o tabuleiro como um grafo de 9 cores com arestas de restrição ao vivo
- 🎯 **Centro de Controle** — selecione a dificuldade (Fácil → Extremo) ou importe um puzzle personalizado de 81 caracteres
- ⚙️ **Heurísticas configuráveis** — ative/desative MRV e Forward Checking para comparar o comportamento do solver
- 🌍 **Bilíngue** — suporte completo a Inglês e Português (PT-BR) via `react-i18next`
- 📚 **Página de Teoria** — documentação interativa sobre coloração de grafos e CSP

---

## 🔥 Diferenciais Técnicos

| Funcionalidade | Implementação |
|---|---|
| Solver não-bloqueante | **Web Worker** (`solver.worker.ts`) |
| Yield de passos em tempo real | **Generators ES6** (`function*`) |
| Seleção inteligente de célula | **Heurística MRV** (Variável Mais Restrita) |
| Poda antecipada | **Forward Checking** |
| Representação do tabuleiro | **Array flat 1D** de 81 inteiros |
| Gerenciamento de estado | **React Context API** |

---

## 🛠️ Stack

- **React 19** + **Vite 8**
- **TypeScript**
- **Tailwind CSS 4.0**
- **react-i18next** + **i18next-browser-languagedetector**
- **Lucide React**

---

## 🚀 Como Começar

Certifique-se de ter o **Node.js v18+** instalado.

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente (Links para Footer e página de Ajuda)
cp .env.example .env

# Iniciar servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no seu navegador.

A configuração das variáveis de ambiente é opcional. Quaisquer links não definidos serão gentilmente ocultados da interface.

---

## 🗺️ Estrutura do Projeto

```
src/
├── components/       # SudokuGrid, SudokuGraph, Sidebar, Footer
├── context/          # SudokuContext (estado global via React Context)
├── hooks/            # useSudoku, useWorker
├── i18n/
│   ├── config.ts     # Configuração do i18next com detecção de idioma do browser
│   └── locales/
│       ├── en.json   # Strings em Inglês
│       └── pt.json   # Strings em Português
├── logic/
│   ├── solver.ts         # Motor de backtracking CSP com MRV + Forward Checking
│   ├── solver.worker.ts  # Wrapper do Web Worker
│   └── sudokuLogic.ts    # Utilitários do tabuleiro, validação, geração
└── pages/
    ├── Home.tsx          # UI principal do solver
    ├── Theory.tsx        # Documentação de teoria dos grafos
    ├── Levels.tsx # Centro de Controle
    ├── Settings.tsx      # Configuração dos algoritmos
    └── Help.tsx          # Início rápido + Roadmap
```

---

## 📚 Referências

- [Grafos e Coloração (UFSC)](https://repositorio.ufsc.br/bitstream/handle/123456789/160734/337662.pdf)
- [Backtracking e Heurística MRV (USP)](http://wiki.icmc.usp.br/images/6/62/SCC210Cap7.pdf)

---

## 📄 Licença

© 2026 Carlos A. Santos