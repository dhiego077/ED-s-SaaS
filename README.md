# ED's Eats

**Plataforma de delivery e gestão para pequenos negócios de alimentação.**

O ED's Eats nasce para permitir que cada estabelecimento tenha uma loja online própria, uma operação organizada e ferramentas de relacionamento com clientes — tudo administrado por um painel visual, sem precisar programar.

## Visão do produto

- **Fácil para o lojista:** painel completo para pedidos, produtos, estoque, vendas e configurações.
- **Fácil para o cliente:** experiência de compra rápida, intuitiva e pensada primeiro para celulares.
- **Identidade própria:** cada loja personaliza marca, cores, fotos, catálogo, horários e entrega.
- **CRM Premium:** relacionamento baseado no histórico de compras, segmentação e campanhas responsáveis pelo WhatsApp.

## Princípios técnicos

1. Arquitetura multiempresa (multi-tenant) desde o início.
2. Isolamento rigoroso dos dados de cada estabelecimento.
3. Permissões por usuário, empresa e função.
4. Operações sensíveis executadas e validadas no servidor.
5. Privacidade, segurança e conformidade com a LGPD como requisitos de produto.
6. Recursos liberados conforme o plano contratado, validados no backend.

## Documentação

- [Requisitos e escopo](docs/requisitos.md)
- [Arquitetura e segurança](docs/arquitetura.md)
- [Plano de desenvolvimento](docs/roadmap.md)
- [Decisão técnica](docs/decisao-tecnica.md)
- [Modelo de dados](docs/modelo-de-dados.md)
- [Estrutura do projeto](docs/estrutura-projeto.md)

## Situação atual

**Fundação técnica e esqueleto do app:** stack inicial definida (Supabase/PostgreSQL + React/TypeScript), modelo conceitual e migração SQL inicial criados, e painel visual inicial em `app/`. A migração ainda não foi aplicada a um projeto Supabase; autenticação e dados reais ainda não estão conectados.

## Importante

O projeto ED's Eats é independente do repositório e da operação atual da ED's Lanchonete. A loja atual será preservada e poderá ser usada como primeira loja piloto somente quando a nova plataforma estiver preparada para recebê-la com segurança.
