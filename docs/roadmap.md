# Roteiro de desenvolvimento — ED's Eats

O roteiro prioriza uma fundação segura antes de adicionar funcionalidades. Cada etapa deverá terminar com testes e validação antes da próxima.

## Fase 0 — Fundação (iniciada)
- [x] Criar repositório separado.
- [x] Definir visão e princípios do produto.
- [x] Registrar requisitos essenciais.
- [x] Registrar arquitetura multi-tenant e princípios de segurança.
- [x] Definir stack inicial (Supabase/PostgreSQL + React/TypeScript).
- [x] Documentar modelo de dados conceitual.
- [x] Criar primeira migração SQL de identidade e multiempresa (ainda não aplicada).
- [ ] Definir identidade visual e localizar o símbolo original da ED's.

## Fase 1 — Estrutura e acesso
- [x] Criar estrutura inicial da aplicação em `app/` (Vite + React + TypeScript).
- [ ] Implementar autenticação.
- [ ] Implementar cadastro de empresa e associação do primeiro proprietário.
- [ ] Implementar papéis e permissões.
- [ ] Criar testes automatizados de isolamento entre empresas.

## Fase 2 — Painel do lojista
- [ ] Visão geral operacional.
- [ ] Cadastro de categorias, produtos, variações e adicionais.
- [ ] Gestão de disponibilidade.
- [ ] Gestão de estoque e histórico de movimentações.
- [ ] Gestão de equipe e permissões.

## Fase 3 — Loja e compra
- [ ] Página pública individual por loja.
- [ ] Personalização de marca e conteúdo.
- [ ] Carrinho e checkout.
- [ ] Endereço, entrega e retirada.
- [ ] Integração de pagamento e confirmação segura.
- [ ] Acompanhamento de pedidos pelo cliente.

## Fase 4 — Operação e inteligência
- [ ] Fila de pedidos em tempo real.
- [ ] Fluxo de status e histórico.
- [ ] Relatórios de vendas e ticket médio.
- [ ] Produtos mais vendidos e horários de pico.
- [ ] Relatórios por período.

## Fase 5 — Planos e administração da plataforma
- [ ] Cadastro e gestão de planos.
- [ ] Assinaturas e situação de pagamento.
- [ ] Controle de recursos por plano no backend.
- [ ] Painel administrativo global.

## Fase 6 — CRM Premium
- [ ] Perfil e histórico de compras do cliente.
- [ ] Indicadores de frequência, recência e valor.
- [ ] Segmentação de clientes.
- [ ] Gestão de permissões de comunicação.
- [ ] Integração oficial de WhatsApp.
- [ ] Campanhas, cupons e medição de resultados.

## Fase 7 — Loja piloto e lançamento
- [ ] Testes completos com dados fictícios.
- [ ] Revisão de segurança e privacidade.
- [ ] Preparar migração controlada da ED's Lanchonete como loja piloto.
- [ ] Homologar operação real antes de abrir para outras empresas.

## Regra de evolução

Não avançar apenas porque a tela está pronta. Cada módulo precisa funcionar, respeitar permissões, proteger dados e ter seus fluxos críticos testados.
