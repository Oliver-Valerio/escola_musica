
# Escola de Música – Front-end

## Sobre o projeto

Aplicação web desenvolvida em Angular para o gerenciamento de uma Escola de Música, integrada ao back-end por meio de uma API REST.

O sistema possui autenticação de usuários e controle de acesso conforme as permissões de cada perfil.

## Tecnologias utilizadas

- Angular 22
- TypeScript
- HTML e CSS
- RxJS
- Integração com API REST
- Autenticação com JWT

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js
- npm
- Back-end do projeto em execução

## Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/Oliver-Valerio/escola_musica.git
```

2. Entre na pasta do front-end:

```bash
cd escola_musica/frontend
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm start
```

5. Acesse a aplicação pelo navegador:

http://localhost:4200

## Integração com o Back-end

O front-end realiza requisições para a API do back-end, configurada inicialmente no endereço:

http://localhost:8080

É necessário iniciar o back-end antes de utilizar as funcionalidades que dependem da API.

## Observações

O projeto utiliza autenticação JWT para controlar o acesso às funcionalidades do sistema, respeitando as permissões de cada tipo de usuário.
