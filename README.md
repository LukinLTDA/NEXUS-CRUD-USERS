# 🚀 CRUD App - Next.js + NestJS

Sistema CRUD completo de usuários com suporte multi-account, frontend em Next.js (React) e backend em NestJS com Prisma e PostgreSQL.

## 📋 Características

- ✅ **Frontend**: Next.js 14 + React 18 + TypeScript
- ✅ **Backend**: NestJS + Prisma + PostgreSQL
- ✅ **Swagger**: Documentação automática da API
- ✅ **Multi-Account**: Sistema de contas com múltiplos usuários
- ✅ **Autenticação**: JWT com refresh tokens e sistema de roles
- ✅ **Superadmin**: Usuário com permissões especiais para gerenciar todas as contas
- ✅ **Operações CRUD**: Criar, Ler, Atualizar e Deletar usuários e contas
- ✅ **Interface Moderna**: Design responsivo e animado
- ✅ **Validação**: Validação de dados no backend (email único, campos obrigatórios)
- ✅ **API REST**: Endpoints bem estruturados
- ✅ **Soft Delete**: Exclusão lógica de registros

## 🛠️ Estrutura do Projeto

```
APP-RAYANE/
├── backend/           # API NestJS
│   ├── prisma/       # Schema do Prisma
│   ├── src/
│   │   ├── accounts/ # Módulo CRUD de Contas
│   │   ├── users/    # Módulo CRUD de Usuários
│   │   ├── prisma/   # PrismaService
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
└── frontend/         # App Next.js
    ├── src/
    │   ├── app/      # Páginas e layouts
    │   └── services/ # API client
    └── package.json
```

## 🚀 Como Executar

### Backend (NestJS)

1. Entre na pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o banco de dados PostgreSQL:
   - Crie um arquivo `.env` na pasta `backend/`
   - Adicione a seguinte linha (ajuste conforme necessário):
   ```
   DATABASE_URL="postgresql://postgres:123asd123@localhost:5432/app-db?schema=public"
   ```
   - Certifique-se de que o PostgreSQL está rodando e crie o banco de dados:
   ```sql
   CREATE DATABASE "app-db";
   ```

4. Gere o cliente Prisma e execute a migração:
```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Inicie o servidor:
```bash
npm run start:dev
```

O backend estará rodando em: `http://localhost:4000`
📚 A documentação Swagger estará disponível em: `http://localhost:4000/api`

### Frontend (Next.js)

1. Abra outro terminal e entre na pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O frontend estará rodando em: `http://localhost:3000`

## 👑 Superadmin

O sistema possui um usuário **superadmin** com permissões especiais para gerenciar todas as contas do sistema.

### 🛠️ Criar Superadmin

Após configurar o banco de dados e executar as migrações, crie o superadmin:

```bash
cd backend
node create-superadmin.js
```

Este script irá:
- ✅ Verificar se já existe um superadmin
- ✅ Criar uma conta administrativa
- ✅ Criar o usuário superadmin com as credenciais padrão

### 🔐 Credenciais Padrão

Após executar o script, você terá:

- **Email**: `superadmin@nexusvision.com`
- **Senha**: `superadmin123`
- **Role**: `superadmin`

⚠️ **Importante**: Altere a senha padrão em produção!

### 🔑 Fazer Login como Superadmin

```http
POST http://localhost:4000/auth/login
Content-Type: application/json

{
  "email": "superadmin@nexusvision.com",
  "password": "superadmin123"
}
```

**Resposta:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "810c66ac91b93a56815e27147ad6f8fd...",
  "user": {
    "id": 12,
    "name": "Super Admin",
    "email": "superadmin@nexusvision.com",
    "phone": "(11) 99999-9999",
    "accountId": 9,
    "role": "superadmin"
  }
}
```

### 🎯 Permissões do Superadmin

O superadmin tem acesso **exclusivo** a todas as rotas de **accounts**:

- ✅ `POST /accounts` - Criar conta
- ✅ `POST /accounts/with-owner` - Criar conta com owner
- ✅ `GET /accounts` - Listar todas as contas
- ✅ `GET /accounts/:id` - Buscar conta por ID
- ✅ `PUT /accounts/:id` - Atualizar conta
- ✅ `DELETE /accounts/:id` - Excluir conta (soft delete)

**Todas essas rotas requerem autenticação com token JWT do superadmin.**

### 📝 Exemplo: Criar Conta com Superadmin

```http
POST http://localhost:4000/accounts/with-owner
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "accountName": "Minha Empresa LTDA",
  "domain": "minhaempresa",
  "ownerName": "João Silva",
  "ownerEmail": "joao@minhaempresa.com",
  "ownerPassword": "senha123",
  "ownerConfirmPassword": "senha123",
  "ownerPhone": "(11) 98765-4321"
}
```

### 🔒 Segurança

- Apenas usuários com `role: 'superadmin'` podem acessar as rotas de accounts
- O token JWT é validado em todas as requisições
- O sistema verifica se o usuário existe e não foi deletado antes de autorizar

## 📡 Endpoints da API

### Auth (Autenticação)

| Método | Endpoint      | Descrição                              | Autenticação |
|--------|---------------|----------------------------------------|--------------|
| POST   | /auth/login   | Faz login e retorna tokens JWT         | Público      |
| POST   | /auth/refresh | Renova o access token com refresh token| Público      |
| POST   | /auth/logout  | Faz logout (invalida refresh token)    | Público      |
| POST   | /auth/me      | Retorna dados do usuário autenticado   | JWT          |

### Accounts (Contas)

> ⚠️ **Todas as rotas de accounts requerem autenticação de superadmin** (token JWT no header `Authorization: Bearer <token>`)

| Método | Endpoint                | Descrição                              | Autenticação |
|--------|-------------------------|----------------------------------------|--------------|
| GET    | /accounts               | Lista todas as contas                  | Superadmin   |
| GET    | /accounts/:id           | Busca uma conta por ID                 | Superadmin   |
| POST   | /accounts               | Cria uma nova conta                    | Superadmin   |
| POST   | /accounts/with-owner     | Cria conta + primeiro usuário (owner)  | Superadmin   |
| PUT    | /accounts/:id            | Atualiza uma conta                     | Superadmin   |
| DELETE | /accounts/:id            | Deleta uma conta (soft delete)         | Superadmin   |

### Users (Usuários)

| Método | Endpoint      | Descrição                              |
|--------|---------------|----------------------------------------|
| GET    | /users        | Lista todos os usuários                |
| GET    | /users/:id    | Busca um usuário por ID                |
| POST   | /users        | Cria um usuário                        |
| PUT    | /users/:id    | Atualiza um usuário                    |
| DELETE | /users/:id    | Deleta um usuário (soft delete)        |

## 🏢 Sistema Multi-Account

O sistema suporta múltiplas contas (organizações/empresas), onde cada conta pode ter vários usuários com diferentes papéis.

### 🎯 Criar Account + Primeiro Usuário (Recomendado)

Crie a conta e o primeiro usuário (owner) em uma única requisição:

```http
POST http://localhost:4000/accounts/with-owner
Content-Type: application/json

{
  "accountName": "Minha Empresa LTDA",
  "domain": "minhaempresa",
  "ownerName": "João Silva",
  "ownerEmail": "joao@minhaempresa.com",
  "ownerPassword": "senha123",
  "ownerConfirmPassword": "senha123",
  "ownerPhone": "(11) 98765-4321"
}
```

**Resposta:**
```json
{
  "account": {
    "id": 1,
    "name": "Minha Empresa LTDA",
    "domain": "minhaempresa",
    "plan": "free",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "owner": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@minhaempresa.com",
    "phone": "(11) 98765-4321",
    "role": "owner",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 🔄 Criar Account e User Separadamente

**Passo 1: Criar a Account**
```http
POST http://localhost:4000/accounts
Content-Type: application/json

{
  "name": "Minha Empresa LTDA",
  "domain": "minhaempresa"
}
```

**Passo 2: Criar o Usuário vinculado à Account**
```http
POST http://localhost:4000/users
Content-Type: application/json
Authorization: Bearer SEU_TOKEN_JWT

{
  "name": "João Silva",
  "email": "joao@minhaempresa.com",
  "password": "senha123",
  "confirmPassword": "senha123",
  "phone": "(11) 98765-4321",
  "accountId": 1,
  "role": "owner"
}
```

### 🔐 Papéis (Roles)

- **superadmin**: Administrador do sistema (pode gerenciar todas as contas)
- **owner**: Proprietário da conta (pode fazer tudo dentro da sua conta)
- **admin**: Administrador (pode gerenciar usuários da conta)
- **member**: Membro comum (acesso básico)

### 📋 Listar Usuários de uma Conta

```http
GET http://localhost:4000/users?accountId=1
Authorization: Bearer SEU_TOKEN_JWT
```

### ✅ Vantagens do Endpoint `/accounts/with-owner`

- ✅ Criação atômica (ou cria tudo ou nada)
- ✅ Mais simples (uma requisição só)
- ✅ Garante que sempre há um owner
- ✅ Evita erros de vinculação

## 🎨 Funcionalidades do Frontend

- ✨ Interface moderna com gradientes e animações
- 📱 Design responsivo (mobile-friendly)
- ✏️ Modal para criar/editar usuários
- 🗑️ Confirmação antes de excluir
- 💬 Mensagens de sucesso e erro
- 🔄 Atualização automática da lista
- 📧 Validação de email único

## 🔧 Tecnologias Utilizadas

### Backend
- NestJS
- Prisma
- PostgreSQL
- Swagger/OpenAPI
- class-validator
- class-transformer

### Frontend
- Next.js 14
- React 18
- TypeScript
- Axios
- CSS3 (Gradientes, Animações)

## 📦 Banco de Dados

O projeto usa **Prisma** com **PostgreSQL**. Certifique-se de ter o PostgreSQL instalado e rodando na porta `5432`.

### Configuração do Banco:

1. **Criar o banco de dados:**
   ```sql
   CREATE DATABASE "app-db";
   ```

2. **Criar arquivo `.env` na pasta `backend/`:**
   ```env
   DATABASE_URL="postgresql://postgres:123asd123@localhost:5432/app-db?schema=public"
   ```

3. **Configuração padrão:**
   - Host: `localhost`
   - Porta: `5432`
   - Usuário: `postgres`
   - Senha: `123asd123`
   - Banco: `app-db`

### Comandos úteis do Prisma:

- `npm run prisma:generate` - Gera o cliente Prisma
- `npm run prisma:migrate` - Executa as migrações do banco
- `npm run prisma:studio` - Abre o Prisma Studio (interface visual para o banco)

## 🏢 Sistema Multi-Account

O sistema suporta múltiplas contas (organizações/empresas), onde cada conta pode ter vários usuários com diferentes papéis.

### 🎯 Criar Account + Primeiro Usuário (Recomendado)

Crie a conta e o primeiro usuário (owner) em uma única requisição:

```http
POST http://localhost:4000/accounts/with-owner
Content-Type: application/json

{
  "accountName": "Minha Empresa LTDA",
  "domain": "minhaempresa",
  "ownerName": "João Silva",
  "ownerEmail": "joao@minhaempresa.com",
  "ownerPassword": "senha123",
  "ownerConfirmPassword": "senha123",
  "ownerPhone": "(11) 98765-4321"
}
```

**Resposta:**
```json
{
  "account": {
    "id": 1,
    "name": "Minha Empresa LTDA",
    "domain": "minhaempresa",
    "plan": "free",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "owner": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@minhaempresa.com",
    "phone": "(11) 98765-4321",
    "role": "owner",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 🔄 Criar Account e User Separadamente

**Passo 1: Criar a Account**
```http
POST http://localhost:4000/accounts
Content-Type: application/json

{
  "name": "Minha Empresa LTDA",
  "domain": "minhaempresa"
}
```

**Passo 2: Criar o Usuário vinculado à Account**
```http
POST http://localhost:4000/users
Content-Type: application/json
Authorization: Bearer SEU_TOKEN_JWT

{
  "name": "João Silva",
  "email": "joao@minhaempresa.com",
  "password": "senha123",
  "confirmPassword": "senha123",
  "phone": "(11) 98765-4321",
  "accountId": 1,
  "role": "owner"
}
```

### 🔐 Papéis (Roles)

- **superadmin**: Administrador do sistema (pode gerenciar todas as contas)
- **owner**: Proprietário da conta (pode fazer tudo dentro da sua conta)
- **admin**: Administrador (pode gerenciar usuários da conta)
- **member**: Membro comum (acesso básico)

### 📋 Listar Usuários de uma Conta

```http
GET http://localhost:4000/users?accountId=1
Authorization: Bearer SEU_TOKEN_JWT
```

### ✅ Vantagens do Endpoint `/accounts/with-owner`

- ✅ Criação atômica (ou cria tudo ou nada)
- ✅ Mais simples (uma requisição só)
- ✅ Garante que sempre há um owner
- ✅ Evita erros de vinculação

## 📚 Documentação da API (Swagger)

A documentação completa da API está disponível automaticamente via Swagger. Após iniciar o backend, acesse:

**http://localhost:4000/api**

No Swagger você pode:
- 📖 Ver todos os endpoints disponíveis
- 🔍 Testar os endpoints diretamente na interface
- 📝 Ver exemplos de requisições e respostas
- ✅ Entender os tipos de dados esperados

## 🎯 Próximos Passos (Melhorias Possíveis)

- [ ] Adicionar paginação
- [ ] Implementar busca/filtros
- [ ] Upload de imagens
- [ ] Testes unitários e E2E
- [ ] Docker e Docker Compose
- [ ] Deploy (Vercel + Railway)
- [ ] Sistema de permissões baseado em roles
- [ ] Convites para adicionar usuários às contas

## 📝 Licença

MIT

---

Desenvolvido com ❤️ usando Next.js e NestJS
