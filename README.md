## NLW Agents

Projeto desenvolvido durante o evento NLW da Rocketseat.

Aplicação web de agendamento para clínicas/médicos com autenticação, painel administrativo, pacientes/médicos, agendamentos e assinatura via Stripe.

### Tecnologias principais

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** + componentes baseados em **Radix UI** (padrão shadcn)
- **Drizzle ORM** (PostgreSQL)
- **Better Auth** (auth e sessão) + Google OAuth
- **Zod** (validação e tipagem de env e formulários)
- **React Hook Form** + **@hookform/resolvers**
- **TanStack Query** e **TanStack Table**
- **Stripe** (SDK client e server) + Checkout/Customer Portal
- **Recharts**, **dayjs/date-fns**, **sonner**, **next-themes**, **nuqs**

### Padrões e organização

- **App Router** em `src/app` com rotas protegidas em `(protected)`
- **Server actions** em `src/actions` usando `next-safe-action`
- **Camada de dados** em `src/data` e **DB** em `src/db` (schema Drizzle)
- **UI reutilizável** em `src/components/ui`
- **Providers** globais em `src/providers`
- **Configuração de ambiente tipada** em `src/env.ts` (Zod)
- **Qualidade de código**: ESLint (simple-import-sort, unused-imports) e Prettier

### Pré-requisitos

- Node.js 20+
- npm (ou Docker para subir um Postgres local via `docker-compose`)
- Conta no Stripe e credenciais do Google OAuth

### Variáveis de ambiente

Crie um arquivo `.env` na raiz com:

```env
# Database
DATABASE_URL="postgres://user:password@localhost:5432/database"

# Google OAuth
GOOGLE_CLIENT_ID="seu_google_client_id"
GOOGLE_CLIENT_SECRET="seu_google_client_secret"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_ESSENTIAL_PLAN_PRICE_ID="price_..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Observação: variáveis que começam com `NEXT_PUBLIC_` são expostas ao cliente.

### Setup rápido

1. Instale as dependências:

```bash
npm install
```

2. (Opcional) Suba o Postgres com Docker:

```bash
docker-compose up -d
```

3. Aplique o schema no banco (Drizzle):

```bash
npx drizzle-kit push
```

4. Execute em desenvolvimento:

```bash
npm run dev
```

### Scripts úteis

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build` / `npm start`: build e produção
- `npm run lint` / `npm run lint:fix`: lint e correção
- `npm run format` / `npm run format:check`: formatar e checar formatação

### Estrutura de pastas (essencial)

- `src/app`: rotas, layouts e páginas (App Router)
- `src/actions`: server actions com `next-safe-action`
- `src/db`: configuração do Drizzle e schema
- `src/data`: consultas e agregações para páginas/widgets
- `src/components/ui`: componentes de interface reutilizáveis
- `src/lib`: auth, utilitários e integrações
- `src/providers`: provedores globais (ex.: React Query)

---

Nome do projeto: **NLW Agents** — desenvolvido durante um evento da **Rocketseat**.
