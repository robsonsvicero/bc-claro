# Base de Conhecimento C.L.A.R.O.

App interno para Robson Svicero registrar evidências estratégicas de diagnósticos digitais e transformar esses achados em contexto reutilizável para relatórios, propostas comerciais, conteúdos e prompts de IA.

## Stack

- Next.js com App Router
- TypeScript
- Supabase Auth e Database
- Tailwind CSS
- React Hook Form
- Zod
- Lucide React

## Funcionalidades do MVP

- Login com Supabase Auth em `/login`
- Dashboard em `/dashboard`
- CRUD de evidências em `/evidencias`, `/evidencias/nova` e `/evidencias/[id]`
- Cadastro e exclusão simples de casos anonimizados em `/casos`
- Busca e filtros por texto, pilar, indicador, prioridade e status
- Exportação Markdown para IA em `/exportar`
- Botões para copiar evidência individual ou contexto filtrado
- Componentes reutilizáveis para shell, cards, botões, inputs, badges, estados vazios e formulários

## Setup

1. Instale as dependências:

```bash
npm install
```

2. Crie um projeto no Supabase.

3. No painel do Supabase, abra o SQL Editor e execute:

```sql
-- conteúdo de supabase/schema.sql
```

4. Crie um usuário em Authentication > Users.

5. Copie `.env.example` para `.env.local` e preencha:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
```

Sem essas variáveis, o app abre `/setup` com as instruções de configuração.

6. Rode o app:

```bash
npm run dev
```

7. Acesse `http://localhost:3000/login`.

## Modelo C.L.A.R.O.

Os pilares fixos do MVP são:

- Clareza
- Legibilidade
- Autoridade
- Relacionamento
- Otimização

Prioridades:

- Alta
- Média
- Baixa

Status:

- Rascunho
- Validado
- Arquivado

## Observações

O schema habilita RLS e libera acesso somente para usuários autenticados. Para um uso multiusuário com permissões por papel, o próximo passo recomendado é adicionar uma tabela de perfis e políticas por owner ou role.
