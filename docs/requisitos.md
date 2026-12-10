# Requisitos do produto — ED's Eats

## 1. Objetivo

Construir uma plataforma SaaS de delivery e gestão para estabelecimentos de alimentação. O sistema deve ser simples para quem compra e completo para quem administra.

## 2. Princípios obrigatórios

### 2.1 Operação simples e painel completo para o lojista

O lojista deve conseguir administrar o negócio sem depender de programação.

**Pedidos**
- Receber pedidos em tempo real.
- Organizar pedidos por status: recebido, confirmado, em preparo, saiu para entrega e concluído.
- Registrar cancelamentos e seus motivos.
- Consultar histórico e detalhes de cada pedido.

**Produtos e estoque**
- Criar e editar produtos, categorias, adicionais e variações.
- Controlar disponibilidade manualmente.
- Controlar quantidade em estoque.
- Baixar estoque automaticamente quando uma venda for confirmada, conforme a regra operacional definida.
- Alertar sobre estoque baixo.
- Manter histórico de entradas, saídas e ajustes.

**Vendas e indicadores**
- Faturamento diário, semanal e mensal.
- Quantidade de pedidos e ticket médio.
- Produtos mais e menos vendidos.
- Horários de pico.
- Comparação entre períodos.
- Relatórios com filtros por período e situação do pedido.

### 2.2 Compra simples para o consumidor

Fluxo esperado:
1. Acessar a loja por um link.
2. Visualizar categorias, produtos, preços e disponibilidade.
3. Escolher tamanhos, opções e adicionais.
4. Adicionar itens ao carrinho e revisar o pedido.
5. Informar endereço e dados necessários para entrega ou retirada.
6. Escolher uma forma de pagamento disponível.
7. Confirmar e acompanhar o andamento do pedido.

A experiência deve ser mobile-first, responsiva, rápida e acessível.

### 2.3 Loja personalizável pelo próprio estabelecimento

Cada empresa poderá configurar, pelo painel:
- Nome, logotipo e identidade visual.
- Cor principal e secundária.
- Banners e fotos.
- Categorias, produtos, descrições, preços, variações e adicionais.
- Horários de funcionamento.
- Modalidades de atendimento (entrega e/ou retirada).
- Taxas, regiões e regras de entrega.
- Disponibilidade de produtos e loja.

A personalização de uma empresa não pode alterar a loja de outra.

### 2.4 CRM integrado no plano Premium

O CRM será um diferencial de plano e deverá oferecer:

**Histórico e visão do cliente**
- Histórico e trajetória de compras.
- Data da última compra.
- Frequência e intervalo entre compras.
- Ticket médio e valor total comprado.
- Produtos e categorias de preferência.

**Segmentação**
- Clientes frequentes.
- Clientes de maior valor.
- Clientes novos.
- Clientes inativos.
- Clientes que compram determinados produtos.
- Clientes que reduziram ou interromperam a frequência de compra.

**Ações de relacionamento**
- Campanhas e ofertas para clientes frequentes.
- Cupons de recuperação para clientes inativos.
- Campanhas de aniversário, quando houver data informada e base legal adequada.
- Sugestões de produtos relacionados.
- Campanhas de recuperação e recorrência.

**WhatsApp**
- Integração por provedor oficial e/ou WhatsApp Business Platform.
- Respeito às regras de opt-in, templates, janela de atendimento e opt-out aplicáveis.
- Registro da origem, data e situação do consentimento/permissão de contato.
- Histórico de campanhas e resultados.
- Bloqueio de envios para contatos sem autorização válida.

O CRM deve ser protegido por controle de plano no servidor. Esconder telas no frontend não é controle de acesso suficiente.

## 3. Perfis e permissões

Papéis iniciais propostos:
- **Administrador da plataforma:** gerencia empresas, planos e configurações globais.
- **Proprietário da loja:** administra sua empresa e seus usuários.
- **Gerente:** opera pedidos, catálogo, estoque e relatórios conforme permissões.
- **Atendente:** acessa as funções operacionais autorizadas.
- **Cliente:** realiza compras e acompanha seus próprios pedidos.

As permissões devem ser verificadas no backend e nas regras de acesso aos dados.

## 4. Requisitos transversais

- Isolamento de dados entre empresas.
- Autenticação segura e recuperação de acesso.
- Registro de ações administrativas relevantes.
- Validação de dados no servidor.
- Proteção contra acesso indevido a pedidos, clientes e relatórios.
- Adequação à LGPD, incluindo transparência, finalidade, minimização e atendimento aos direitos dos titulares.
- Layout responsivo e acessibilidade.
- Tratamento claro de falhas de pagamento, conexão e processamento de pedidos.

## 5. Fora do escopo da primeira entrega

Para evitar uma primeira versão grande demais, os itens abaixo serão planejados em fases:
- Programa avançado de fidelidade e pontos.
- Aplicativo nativo para Android/iOS.
- Integrações com múltiplos marketplaces.
- Automação avançada de marketing multicanal.
- Previsões de demanda e recomendações por inteligência artificial.

## 6. Critérios de aceite essenciais

- Uma empresa não consegue consultar ou alterar dados de outra, mesmo manipulando chamadas ou identificadores.
- Um usuário só executa ações permitidas para seu papel.
- O cliente consegue concluir uma compra pelo celular sem ajuda do lojista.
- O lojista consegue atualizar catálogo, preços e disponibilidade pelo painel.
- O estoque e os indicadores refletem pedidos conforme regras documentadas.
- Recursos Premium não podem ser usados por empresas sem o plano correspondente.
