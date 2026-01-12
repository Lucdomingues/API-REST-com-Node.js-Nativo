# API REST com Node.js Nativo

Este projeto é uma API REST desenvolvida **sem frameworks**, utilizando apenas recursos nativos do Node.js.

## Sumário

- [Objetivo do projeto](#objetivo-do-projeto)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Rotas](#rotas)
- [Front-end](#front-end)
- [Observações](#observações)
- [Como executar o projeto](#como-executar-o-projeto)


## Objetivo do projeto
Demonstrar domínio dos fundamentos do backend:
- HTTP
- Streams
- Arquitetura em camadas
- Validação de dados
- Tratamento de erros
- Lógica de negócio desacoplada

## Tecnologias
- Node.js (http, fs, path)
- JavaScript
- JSON como persistência simples (didático)

## Arquitetura
- server: roteamento e camada HTTP
- controllers: entrada/saída
- services: regras de negócio
- validations: validação centralizada
- utils: funções reutilizáveis
- errors: erros customizados

## Rotas
GET /users  
GET /users/:id  
POST /users  
PUT /users/:id  
DELETE /users/:id  

## Front-end

O front-end deste projeto foi criado apenas como interface simples
para consumo e validação da API.

Não é o foco do projeto, nem segue padrões avançados de arquitetura
ou frameworks modernos.

O objetivo principal é demonstrar:
- Funcionamento correto da API
- Integração front + back
- Fluxo completo HTTP

## Observações
Este projeto não utiliza:
- Frameworks (Express, Fastify)
- Banco de dados
- ORMs
- DevOps

Essas decisões foram intencionais para focar nos fundamentos.

## Como executar o projeto

```bash
git clone https://github.com/Lucdomingues/API-REST-com-Node.js-Nativo.git
cd ./API-REST-com-Node.js-Nativo/backend/api_rest_nativa/
node --watch ./server.js
```
Servidor Node.js em execução na porta 3000.

O front-end pode ser acessado em http://localhost:3000/
.
A interface é servida diretamente pelo backend, **com finalidade didática**, para consumo e validação da API.
