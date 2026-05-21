# Express User CRUD API

API REST simples para gerenciamento de usuários utilizando:

* Node.js
* Express
* PostgreSQL
* Sequelize ORM
* Docker

O projeto foi desenvolvido com foco em aprendizado de:

* APIs REST
* integração com banco de dados PostgreSQL
* ORM com Sequelize
* migrations
* containers Docker
* organização em camadas

---

# Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* Sequelize
* Sequelize CLI
* Docker

---

# Estrutura do projeto

```text
src/
├── config/
│   └── database.js
│
├── controllers/
│   └── userController.js
│
├── database/
│   └── migrations/
│
├── models/
│   └── User.js
│
├── routes/
│   └── userRoutes.js
│
└── server.js
```

---

# Arquitetura

O projeto segue o padrão arquitetural MVC:

## Routes

Responsáveis por definir as rotas da aplicação.

Exemplo:

```js
router.get('/users', getAllUsers)
```

---

## Controllers

Contêm a lógica das requisições HTTP.

Responsáveis por:

* receber requests
* validar dados
* chamar models
* retornar responses

---

## Models

Representam as entidades do banco de dados utilizando Sequelize ORM.

Exemplo:

```js
User.create()
User.findAll()
```

---

## views

Por enquanto, não há o grupo views dado que o frontend não foi implementado.

---

## Migrations

Responsáveis pelo versionamento da estrutura do banco de dados.

Permitem:

* criar tabelas
* alterar colunas
* desfazer alterações
* manter histórico do schema

---

# Configuração do ambiente

## 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
```

---

## 2. Instalar dependências

```bash
npm install
```

---

# Configuração do PostgreSQL com Docker

## Criar container PostgreSQL

```bash
docker run --name postgres-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=123456 \
  -e POSTGRES_DB=databaseusers \
  -p 5432:5432 \
  -d postgres
```

---

## Verificar container em execução

```bash
docker ps
```

---

# Configuração do banco

Exemplo de configuração em:

```text
src/config/database.js
```

```js
export default {
  dialect: 'postgres',
  host: 'localhost',
  username: 'postgres',
  password: '123456',
  database: 'databaseusers',
  define: {
    timestamps: true,
    underscored: true,
  },
}
```

---

# Executando migrations

## Gerar migration

```bash
npx sequelize-cli migration:generate --name create-users-table
```

---

## Executar migrations

```bash
npx sequelize-cli db:migrate
```

---

# Executando a aplicação

```bash
npm run start
```

ou

```bash
node src/server.js
```

---

# Endpoints da API

## Criar usuário

```http
POST /users/register
```

### Body

```json
{
  "name": "Janailton",
  "age": 54,
  "email": "janailtonsoares@gmail.com"
}
```

---

## Listar usuários

```http
GET /users/list
```

---

## Atualizar usuário

```http
PUT /users/update/:id
```

---

## Deletar usuário

```http
DELETE /users/delete/:id
```

---

# Conceitos praticados

* CRUD
* API REST
* HTTP Methods
* PostgreSQL
* Sequelize ORM
* Migrations
* Docker
* Organização em camadas
* Integração backend + banco de dados

---

# Melhorias futuras

* Validação de dados
* Tratamento global de erros
* Variáveis de ambiente com dotenv
* Autenticação JWT
* Paginação
* Testes automatizados
* Docker Compose
* Documentação Swagger

---

Desenvolvido para fins de estudo e prática de backend com Node.js.
