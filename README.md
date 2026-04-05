# Exercício Gulp

Projeto de exercício com automação de tarefas usando **Gulp 4**.

## Tarefas implementadas

| Tarefa | Comando | O que faz |
|--------|---------|-----------|
| Compilar SASS | `gulp sass` | Compila `src/scss/**/*.scss` → `dist/css/main.min.css` |
| Comprimir imagens | `gulp images` | Otimiza `src/images/**/*` → `dist/images/` |
| Minificar JS | `gulp js` | Concatena e minifica `src/js/**/*.js` → `dist/js/main.min.js` |
| Build completo | `gulp build` | Roda as 3 tarefas acima em paralelo |
| Modo dev | `gulp` | Build + fica vigiando mudanças nos arquivos |

## Estrutura de pastas

```
exercicio_gulp/
├── gulpfile.js          ← automação de tarefas
├── package.json         ← dependências
├── index.html           ← página de exemplo
├── src/
│   ├── scss/
│   │   └── main.scss    ← estilos em SASS
│   ├── js/
│   │   └── main.js      ← scripts (não minificados)
│   └── images/          ← imagens originais
└── dist/                ← gerado pelo Gulp (não versionar)
    ├── css/
    ├── js/
    └── images/
```

## Como usar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar build completo
gulp build

# 3. Ou rodar em modo dev (com watch)
gulp
```

## Branch

Este projeto está na branch **exercicio_gulp**.
