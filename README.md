# ProjetoNodes — API de Usuários (Express + Sequelize + Postgres)

## Visão Geral
- API REST para CRUD de usuários com `Express`, `Sequelize` e `PostgreSQL`.
- Rotas base em `http://localhost:3000/usuarios`.
- Modelo `User` com campos `id`, `name`, `age`, `email`.

## Requisitos
- Node.js 18+ (usa `fetch` nativo).
- PostgreSQL 13+ (local ou em container).
- NPM 8+.

## Instalação
- `npm install`
- Scripts disponíveis:
  - `npm run dev` — inicia com watch
  - `npm start` — inicia sem watch
  - Referência: `package.json:7-12`

## Configuração de Banco
- Arquivo de config: `src/config/database.js:1-15`
  - `dialect: 'postgres'`
  - `host: 'localhost'`
  - `username: 'postgres'`
  - `password: 'postgres'`
  - `database: 'usersdb'`
- Crie o banco `usersdb` e usuário `postgres` com a senha definida.
- Opcional: variável `PORT` para alterar porta do servidor (padrão `3000`).

## Migrações
- Arquivo de mapeamento: `.sequelizerc:6-9`
- Migração de criação de tabela: `src/database/migrations/20251219023541-create-users-table.cjs`
  - Campos: `id (UUID)`, `name (STRING)`, `age (INTEGER)`, `email (STRING, unique)`, `created_at`, `updated_at`
- Executar migrações:
  - `npx sequelize-cli db:migrate`

## Execução
- Iniciar servidor:
  - `npm run dev` ou `npm start`
- Servidor:
  - Base de rotas: `src/server.js:8`
  - Porta: `src/server.js:10-13`

## Modelo e Rotas
- Modelo `User`: `src/models/User.js:1-33`
  - `id: UUID (primaryKey)`
  - `name: STRING (required)`
  - `age: INTEGER (required)`
  - `email: STRING (required, unique)`
- Rotas: `src/routes.js:6-11`
  - `POST /usuarios` — cria usuário
  - `GET /usuarios` — lista usuários
  - `GET /usuarios/:id` — obtém por id
  - `PUT /usuarios/:id` — atualiza por id
  - `DELETE /usuarios/:id` — remove por id
- Controllers: `src/controllers/userController.js`
  - `createUser`: `3-28`
  - `getAllUsers`: `30-37`
  - `getUserById`: `39-52`
  - `updateUser`: `54-68`
  - `deleteUser`: `70-84`

## Esquema de Requisição
- Campos esperados em `JSON`:
  - `name` (string), `age` (number), `email` (string)
- Exemplo válido:
```json
{ "name": "Maria", "age": 25, "email": "maria@example.com" }
```

## Exemplos com curl
- Criar:
```bash
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{ "name": "Mario", "age": 45, "email": "mario@email.com" }'
```
- Listar:
```bash
curl http://localhost:3000/usuarios
```
- Buscar por ID:
```bash
curl http://localhost:3000/usuarios/<UUID>
```
- Atualizar:
```bash
curl -X PUT http://localhost:3000/usuarios/<UUID> \
  -H "Content-Type: application/json" \
  -d '{ "name": "Novo Nome" }'
```
- Remover:
```bash
curl -X DELETE http://localhost:3000/usuarios/<UUID>
```

## Exemplos com PowerShell
- Criar:
```powershell
$body = @{ name = "Mario"; age = 45; email = "mario@email.com" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:3000/usuarios -ContentType "application/json" -Body $body
```
- Atualizar:
```powershell
$body = @{ name = "Atualizado" } | ConvertTo-Json
Invoke-RestMethod -Method Put -Uri http://localhost:3000/usuarios/<UUID> -ContentType "application/json" -Body $body
```

## Thunder Client
- Método `POST`, URL `http://localhost:3000/usuarios`
- Body `JSON`:
```json
{ "name": "Mario", "age": 45, "email": "mario@email.com" }
```
- Demais métodos: `GET`, `PUT`, `DELETE` no mesmo endpoint base.

## Estrutura
- `src/server.js` — inicia servidor Express
- `src/routes.js` — define rotas REST
- `src/controllers/userController.js` — lógica CRUD
- `src/models/User.js` — definição do modelo
- `src/database/index.js` — inicializa Sequelize com configuração
- `src/config/database.js` — configurações do Postgres
- `src/database/migrations/...` — migrações

## Troubleshooting
- Erro de conexão:
  - Verifique credenciais e se o Postgres está rodando (`localhost:5432`).
- Migração não encontrada:
  - Confirme `.sequelizerc` e rode `npx sequelize-cli db:migrate`.
- Chaves inválidas:
  - Use `name`, `age`, `email` (não `nome`, `Idade`).

## Observações
- `PORT` pode ser definido via ambiente (`set PORT=4000` no Windows) para alterar a porta.
- Testes de API de exemplo em `test_api_v2.js` (executar com `node test_api_v2.js`).
- 
- 
- - Iniciar container existente: docker start projetonodes-postgres
- Verificar containers: docker ps -a
- Criar e iniciar (se não existir):
  - docker run -d --name projetonodes-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=usersdb -p 5432:5432 postgres
- Ver logs do banco: docker logs -f projetonodes-postgres
Ambiente

- Ajustar .env na raiz:
  - DB_HOST=localhost
  - DB_USERNAME=postgres
  - DB_PASSWORD=postgres
  - DB_NAME=usersdb
Migrações

- Aplicar migrações: npx sequelize-cli db:migrate
Aplicação

- Instalar dependências: npm install
- Iniciar servidor: npm start
- Iniciar com watch: npm run dev
Teste Rápido

- Listar usuários: curl http://localhost:3000/usuarios
- Fluxo CRUD completo: .\scripts\crud_flow.ps1

