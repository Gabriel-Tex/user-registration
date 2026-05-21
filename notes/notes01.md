# Docker + PostgreSQL + Sequelize — Anotações

# Rodando PostgreSQL com Docker

## Comando

```bash
sudo docker run --name postgres-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=123456 \
  -e POSTGRES_DB=databaseusers \
  -p 5432:5432 \
  -d postgres
```

---

## Explicação

Esse comando:

- baixa a imagem oficial do PostgreSQL (caso ainda não exista)
- cria um container
- inicia o PostgreSQL dentro dele

---

## Partes importantes

### `sudo`

Executa o Docker com permissões administrativas.

---

### `docker run`

Cria e inicia um container.

---

### `--name postgres-db`

Define o nome do container.

Nesse caso:

```text
postgres-db
```

---

### `-e POSTGRES_USER=postgres`

Cria o usuário do PostgreSQL.

---

### `-e POSTGRES_PASSWORD=123456`

Define a senha do usuário.

---

### `-e POSTGRES_DB=databaseusers`

Cria automaticamente um banco chamado:

```text
databaseusers
```

---

### `-p 5432:5432`

Mapeia portas:

```text
PORTA_PC:PORTA_CONTAINER
```

Ou seja:

```text
localhost:5432
↓
PostgreSQL dentro do container
```

Isso permite:
- Express conectar
- Beekeeper conectar
- outros programas acessarem o banco

---

### `-d`

Executa o container em background.

Sem isso o terminal ficaria preso ao processo.

---

### `postgres`

Imagem oficial utilizada.

Por padrão equivale a:

```text
postgres:latest
```

---

# Verificando containers ativos

## Comando

```bash
sudo docker ps
```

---

# Instalação do Sequelize

## Comando

```bash
npm install --save sequelize
```

Instala o Sequelize no projeto.

O Sequelize é um ORM para Node.js.

---

## O que é ORM?

ORM = Object Relational Mapping

Permite:
- manipular banco usando JavaScript
- criar models
- evitar SQL manual em muitos casos

---

# Instalação do driver PostgreSQL

## Comando

```bash
npm install --save pg pg-hstore
```

### `pg`

Driver PostgreSQL para Node.js.

Responsável pela conexão com o banco.

---

### `pg-hstore`

Usado internamente pelo Sequelize com PostgreSQL.

Necessário para alguns tipos de serialização de dados.

---

# Instalação do Sequelize CLI

## Comando

```bash
npm install sequelize-cli --save-dev
```

Instala a CLI do Sequelize.

Ela permite:

- criar migrations
- criar models
- gerar estrutura do projeto
- executar migrations

---

# Configuração típica do PostgreSQL

```javascript
{
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '123456',
  database: 'databaseusers'
}
```
