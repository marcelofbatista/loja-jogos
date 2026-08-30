# LH Games — Loja de Jogos

E-commerce de jogos eletrônicos feito em Angular, com **vitrine** para o cliente e **área de gestão** de produtos para o administrador, consumindo uma **API REST**.

Projeto da UC10 (Framework Front-End com Consumo de API) — Curso Programador Full-Stack / SENAI.

## Tecnologias
- Angular 18
- TypeScript
- Bootstrap 5
- JSON-server (API REST de desenvolvimento)

## Funcionalidades
- **Vitrine (home):** carrossel e listagem de produtos, consumindo a API.
- **Gestão de produtos:** listar, cadastrar, editar e excluir (CRUD completo).
- **Login:** tela de acesso.

## Como rodar localmente

Pré-requisito: Node.js instalado.

1. Instale as dependências:
```bash
   npm install
```
2. Em um terminal, suba a API (JSON-server):
```bash
   npx json-server --watch db.json
```
   A API roda em http://localhost:3000/produtos
3. Em outro terminal, rode a aplicação:
```bash
   ng serve
```
4. Abra http://localhost:4200 no navegador.

## Rotas
- `/painel-principal` — vitrine (home)
- `/gestao` — administração de produtos (CRUD)
- `/cadastro-produto` e `/cadastro-produto/:id` — formulário de cadastro/edição
- `/login` — tela de login

## Autor
Marcelo Ferreira Batista