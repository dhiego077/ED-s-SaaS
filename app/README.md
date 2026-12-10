# Aplicação ED's Eats

Aplicação independente da página institucional que fica na raiz do repositório.

## Requisitos

- Node.js LTS
- npm

## Executar localmente

```bash
cd app
npm install
cp .env.example .env.local
npm run dev
```

O painel inicial é apenas uma estrutura visual: os indicadores aparecem vazios até a conexão com o Supabase e a implementação dos módulos de autenticação e dados.

## Configuração Supabase

Preencha em `.env.local`:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Use somente a chave pública/anon ou publishable no navegador. Nunca coloque `service_role`, senhas ou segredos em variáveis `VITE_*`.

A migração inicial está em `../supabase/migrations/`. Não conecte dados reais antes de aplicar e testar as políticas de segurança.
