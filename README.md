# FocusFlow Board

Aplicação web em **React + TypeScript + Vite** que combina um quadro **Kanban** enxuto com um **timer Pomodoro** vinculado à tarefa ativa, busca instantânea, filtros por prioridade e persistência automática no `localStorage`.

## Funcionalidades

- **Quadro Kanban em 3 estágios** (`Backlog`, `Em Progresso`, `Concluído`).
- **Pomodoro integrado (25m / 5m)** que contabiliza automaticamente os ciclos concluídos na tarefa selecionada.
- **Busca por título, descrição ou `#tag`** e filtro por prioridade (`Alta`, `Média`, `Baixa`).
- **Persistência local (`localStorage`)** + exportação das tarefas em `.json`.
- **Tipagem estrita em TypeScript** com arquitetura modular (`types/`, `hooks/`, `components/`).

## Stack

- React 19
- TypeScript 5 (strict mode)
- Vite 6

## Como executar localmente

```bash
npm install
npm run dev
```

Para verificar tipos e gerar build de produção:

```bash
npm run typecheck
npm run build
```

## Estrutura

```text
focusflow-board/
├── index.html
├── src/
│   ├── components/
│   │   ├── PomodoroBar.tsx
│   │   ├── TaskCard.tsx
│   │   └── TaskForm.tsx
│   ├── hooks/
│   │   ├── useLocalStorage.ts
│   │   └── usePomodoro.ts
│   ├── types/
│   │   └── task.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
└── vite.config.ts
```

## Licença

MIT — veja [LICENSE](LICENSE).
