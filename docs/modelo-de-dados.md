# Modelo de dados — ED's Eats

Este é o modelo conceitual inicial. O esquema será ampliado por migrações pequenas, com testes. Não é uma autorização para colocar dados reais ainda.

## Identidade e empresas

- `auth.users`: identidade gerenciada pelo Supabase Auth.
- `profiles`: dados básicos do perfil do usuário.
- `tenants`: cada estabelecimento/empresa.
- `tenant_memberships`: associação entre usuário e empresa, com papel e estado.
- `plans` e `subscriptions`: catálogo de planos e assinatura de cada empresa.

Um usuário poderá pertencer a mais de uma empresa. A associação ativa deverá ser validada no servidor.

## Operação da loja

- `storefront_settings`: nome público, slug, logo, cores, banners, horários e regras de entrega.
- `categories`: categorias do cardápio.
- `products`: produtos e disponibilidade.
- `product_variants` e `product_addons`: tamanhos, variações e adicionais.
- `inventory_items`: itens controlados em estoque.
- `stock_movements`: entradas, saídas, perdas e ajustes.
- `customers` e `customer_addresses`: clientes no contexto da loja.
- `orders`, `order_items` e `order_status_events`: pedido, fotografia dos itens/preços no momento da compra e histórico de status.
- `payments`: referência externa e estado do pagamento; nunca armazenar número completo de cartão ou código de segurança.

## CRM e auditoria

- `consents`: finalidade, origem, data e situação da permissão de comunicação.
- `customer_segments`, `campaigns` e `campaign_events`: recursos do CRM, liberados e verificados no backend conforme o plano.
- `audit_logs`: trilha de ações administrativas e operações sensíveis.

## Regras de modelagem

- Tabelas de dados de loja terão `tenant_id` obrigatório e índice adequado.
- Chaves estrangeiras compostas ou validações no servidor impedirão vínculos entre registros de empresas diferentes.
- Valores monetários serão armazenados em `numeric` com precisão definida, nunca em ponto flutuante.
- Pedidos guardarão descrição, quantidade e preço unitário históricos; editar um produto não reescreve pedidos antigos.
- Baixa de estoque e transição de pedido serão transacionais e idempotentes.
- Exclusões de registros financeiros/operacionais serão restritas; preferir cancelamento ou arquivamento com histórico.
- Dados pessoais serão minimizados e tratados conforme a LGPD.

## Primeira migração

A migração `0001_identity_and_tenants.sql` cria apenas perfis, empresas e associações, com RLS habilitado e políticas de leitura restritas. A criação de empresa e a atribuição do papel proprietário serão implementadas por uma função de onboarding validada no servidor antes de liberar o cadastro público.
