# Sequelize Migrations — Anotações

# Gerando uma migration

## Comando

```bash
npx sequelize-cli migration:generate --name create-users-table
```

---

# O que esse comando faz

Gera um arquivo de migration do :contentReference[oaicite:0]{index=0}.

Migrations servem para:
- criar tabelas
- alterar colunas
- modificar estrutura do banco
- versionar schema do banco de dados

---

# Explicando o comando

## `npx`

Executa pacotes Node sem instalar globalmente.

---

## `sequelize-cli`

CLI do Sequelize.

Ferramenta usada para:
- migrations
- models
- seeders

---

## `migration:generate`

Gera um novo arquivo de migration.

---

## `--name create-users-table`

Define o nome da migration.

O Sequelize gera automaticamente:

```text
timestamp-create-users-table.js
```

Exemplo:

```text
20260520222659-create-users-table.js
```

---

# O que foi criado

## Pasta

```text
src/database/migrations
```

---

## Arquivo

```text
20260520222659-create-users-table.js
```

---

# Estrutura típica de migration

Exemplo:

```javascript
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('Users', {
    id: {
      type: Sequelize.UUID,
      primaryKey: true
    }
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('Users');
}
```

---

# Conceito importante

## `up`

Executa a alteração.

Exemplo:
- criar tabela
- adicionar coluna

---

## `down`

Desfaz a alteração.

Exemplo:
- remover tabela
- remover coluna

---

# Executando migrations

## Comando

```bash
npx sequelize-cli db:migrate
```

---

# O que esse comando faz

Executa todas as migrations pendentes no banco de dados.

---

# Fluxo interno

```text
Migration JS
    ↓
Sequelize
    ↓
SQL
    ↓
PostgreSQL
```

---

# Resultado

O Sequelize:
- leu o arquivo de migration
- executou os comandos SQL
- criou a tabela no PostgreSQL

---

# Como o Sequelize controla migrations

Ele cria automaticamente uma tabela chamada:

```text
SequelizeMeta
```

---

# Função da SequelizeMeta

Guardar:
- quais migrations já foram executadas

---

# Exemplo

```text
SequelizeMeta
```

| name |
|---|
| 20260520222659-create-users-table.js |

---

# Por que isso é importante?

Evita:
- executar migration duplicada
- recriar tabelas
- conflitos no banco

---

# Fluxo comum em projetos

## 1. Criar migration

```bash
npx sequelize-cli migration:generate --name create-users-table
```

---

## 2. Editar migration

Adicionar:
- colunas
- tipos
- constraints

---

## 3. Executar migration

```bash
npx sequelize-cli db:migrate
```

---

# Comandos úteis adicionais

## Desfazer última migration

```bash
npx sequelize-cli db:migrate:undo
```

---

## Desfazer todas

```bash
npx sequelize-cli db:migrate:undo:all
```

---

## Ver status das migrations

```bash
npx sequelize-cli db:migrate:status
```

---

# Relação entre Model e Migration

## Model

Representa:
- entidade da aplicação

Exemplo:

```javascript
User
```

---

## Migration

Representa:
- estrutura real do banco

Exemplo:

```text
CREATE TABLE users
```

---

# Importante entender

Model NÃO cria automaticamente a tabela.

Quem cria é:
- migration
ou
- sync()

---

# Em projetos profissionais

Mais comum usar:

```text
Migrations
```

e evitar:

```javascript
sequelize.sync()
```

porque migrations:
- são versionadas
- mais seguras
- mais controladas
