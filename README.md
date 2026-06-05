# Mundo 3D Gestão — V3 com CRUD real

Esta versão já permite **cadastrar, editar e excluir** diretamente no app, com persistência local via **localStorage**.

## O que significa CRUD real nesta versão
- Criar registros
- Editar registros
- Excluir registros
- Restaurar base inicial
- Dados salvos no navegador
- Dashboards reagem às mudanças feitas nas bases principais

## Módulos com CRUD
- Produtos
- Máquinas
- Estoque
- Mov. Estoque
- Ordens Produção
- Projetos
- Precificação
- Clientes
- Pedidos
- Prospecções
- Cartilha Clientes
- Rentabilidade Clientes
- Financeiro

## Importante
Nesta V3, os dados ficam salvos **no navegador** de quem estiver usando. Ainda não é multiusuário e ainda não usa banco de dados.
O próximo passo natural é a V4 com banco e login.

## Rodar localmente
```bash
npm install
npm run dev
```

## Publicar na Vercel
1. Suba esta pasta para um repositório no GitHub
2. Na Vercel, use **Add New Project**
3. Escolha o repositório
4. Clique em **Deploy**
