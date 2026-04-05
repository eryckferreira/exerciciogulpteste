#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# setup_github.sh
# Execute este script na pasta do projeto para configurar o git e enviar
# o projeto para o GitHub na branch exercicio_gulp
# ─────────────────────────────────────────────────────────────────────────────

set -e  # Para o script se qualquer comando falhar

echo ""
echo "========================================="
echo "  Configuração do repositório Git/GitHub"
echo "========================================="
echo ""

# ── 1. Pede os dados do usuário ───────────────────────────────────────────────
read -p "Seu nome no Git (ex: João Silva): " NOME_GIT
read -p "Seu e-mail no Git (mesmo do GitHub): " EMAIL_GIT
read -p "URL do repositório GitHub (ex: https://github.com/usuario/repo.git): " REPO_URL

echo ""
echo "Configurando Git..."
git config user.name  "$NOME_GIT"
git config user.email "$EMAIL_GIT"

# ── 2. Inicializa o repositório ───────────────────────────────────────────────
if [ ! -d ".git" ]; then
  git init
  echo "✔ Repositório Git inicializado"
else
  echo "✔ Repositório Git já existe"
fi

# ── 3. Cria e muda para a branch exercicio_gulp ───────────────────────────────
git checkout -b exercicio_gulp 2>/dev/null || git checkout exercicio_gulp
echo "✔ Branch 'exercicio_gulp' criada e selecionada"

# ── 4. Adiciona todos os arquivos ─────────────────────────────────────────────
git add .
echo "✔ Arquivos adicionados ao staging"

# ── 5. Faz o commit ───────────────────────────────────────────────────────────
git commit -m "feat: adiciona gulpfile com compilação SASS, compressão de imagens e minificação JS"
echo "✔ Commit realizado"

# ── 6. Adiciona o remote e faz o push ────────────────────────────────────────
git remote add origin "$REPO_URL" 2>/dev/null || git remote set-url origin "$REPO_URL"
echo "✔ Remote 'origin' configurado"

echo ""
echo "Enviando para o GitHub (branch: exercicio_gulp)..."
git push -u origin exercicio_gulp
echo ""
echo "========================================="
echo "  ✅ Projeto enviado com sucesso!"
echo "  Branch: exercicio_gulp"
echo "========================================="
echo ""
