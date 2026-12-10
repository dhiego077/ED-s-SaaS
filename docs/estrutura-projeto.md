# Estrutura planejada do repositório

```text
ED-s-SaaS/
├── index.html                 # site institucional atual (GitHub Pages)
├── docs/                      # requisitos, arquitetura, decisões e roadmap
├── app/                       # aplicação React + TypeScript (painel e loja)
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── app/                # rotas, layouts e inicialização
│       ├── components/         # componentes reutilizáveis
│       ├── features/
│       │   ├── auth/
│       │   ├── onboarding/
│       │   ├── dashboard/
│       │   ├── catalog/
│       │   ├── inventory/
│       │   ├── orders/
│       │   ├── customers/
│       │   └── settings/
│       ├── lib/                # cliente Supabase e utilitários
│       └── styles/
└── supabase/
    ├── config.toml
    └── migrations/             # SQL versionado
```

A estrutura será criada gradualmente. A página institucional na raiz não será substituída pelo app. Segredos locais ficarão em arquivos ignorados pelo Git; somente um `.env.example` com nomes de variáveis sem valores reais poderá ser versionado.
