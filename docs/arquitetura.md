# Arquitetura inicial — ED's Eats

## 1. Diretriz principal: multi-tenant desde o primeiro dia

O ED's Eats será uma única plataforma atendendo várias empresas. Cada empresa (tenant) terá seus próprios usuários, catálogo, pedidos, clientes, estoque, configurações e relatórios.

Toda entidade pertencente a uma loja deverá carregar uma referência inequívoca à empresa, por exemplo `tenantId`. A empresa ativa do usuário deve ser determinada por uma associação validada no servidor — nunca confiando apenas em um `tenantId` enviado pelo navegador.

## 2. Áreas da plataforma

1. **Site público:** apresentação do ED's Eats, planos e cadastro.
2. **Painel da plataforma:** administração global de empresas, planos, assinaturas e suporte.
3. **Painel do lojista:** operação da empresa, equipe, catálogo, estoque, pedidos, relatórios e personalização.
4. **Loja pública:** vitrine individual, carrinho, checkout e acompanhamento do pedido.
5. **CRM Premium:** clientes, segmentos, campanhas e métricas de relacionamento.

## 3. Domínios de dados propostos

Modelo conceitual inicial (não é ainda um esquema definitivo de banco):

- `tenants`: empresa, slug, situação, plano e configurações.
- `memberships`: relação entre usuário, empresa e papel.
- `users`: identidade e dados de autenticação.
- `plans` e `subscriptions`: recursos disponíveis e situação da assinatura.
- `categories`, `products`, `product_options`: catálogo.
- `inventory_items`, `stock_movements`: estoque e movimentações.
- `customers`, `customer_addresses`: clientes e endereços no escopo da empresa.
- `orders`, `order_items`, `order_status_events`: pedidos e histórico de status.
- `payments`: referências e situação dos pagamentos; não armazenar dados sensíveis de cartão.
- `storefront_settings`: marca, cores, banners, horários e entrega.
- `consents`: permissões e origem de contato para comunicação.
- `customer_segments`, `campaigns`, `campaign_events`: CRM e campanhas.
- `audit_logs`: trilha de ações sensíveis.

Dados globais da plataforma devem ser separados dos dados pertencentes às lojas.

## 4. Segurança e isolamento

Regras que não podem ser negociadas:
- Negar acesso por padrão.
- Validar associação ativa do usuário à empresa em toda operação protegida.
- Validar papel e permissão para cada ação.
- Aplicar isolamento também em consultas, funções, arquivos e tarefas agendadas.
- Não confiar em identificadores, preços, totais, descontos ou permissões enviados pelo cliente.
- Recalcular valores e validar disponibilidade no servidor antes de confirmar pedidos.
- Executar alterações críticas de estoque e status com consistência e proteção contra duplicidade.
- Registrar alterações administrativas e operações relevantes.
- Não colocar chaves privadas, segredos ou credenciais administrativas no frontend.
- Testar explicitamente tentativas de acesso cruzado entre duas empresas.

## 5. Planos e recursos

A disponibilidade de recursos será definida por permissões/entitlements do plano. O backend deverá verificar a assinatura e a permissão antes de executar cada recurso Premium. A interface pode ocultar ou explicar recursos indisponíveis, mas não será a camada de segurança.

## 6. Integrações externas

**Pagamentos:** usar provedor compatível com o mercado e confirmar pagamentos por notificações verificadas no servidor. Não considerar um pedido pago apenas porque o navegador informou sucesso.

**WhatsApp:** utilizar integração oficial ou provedor autorizado. Guardar permissões e eventos de comunicação; oferecer descadastro; respeitar templates e políticas vigentes.

**Arquivos e imagens:** separar arquivos por empresa e validar autorização de leitura e gravação.

## 7. Tecnologia: decisão pendente de validação

A experiência prévia do projeto piloto com Firebase torna Firebase uma opção candidata (Authentication, Firestore e Cloud Functions), mas a escolha final deve considerar consultas analíticas, transações, custos, regras de isolamento, relatórios e crescimento.

Antes de implementar o banco, será feita uma decisão técnica documentada. Não reutilizar as regras de segurança do projeto atual da ED's Lanchonete.

## 8. Ambientes

- Desenvolvimento: testes e dados fictícios.
- Homologação: validação de fluxos e integrações.
- Produção: dados reais, monitoramento, backups e controles de acesso.

Segredos e configurações devem ser gerenciados por ambiente, nunca versionados no repositório.

## 9. Testes mínimos de segurança

- Usuário da Loja A tentando ler pedido da Loja B.
- Usuário da Loja A tentando alterar produto ou estoque da Loja B.
- Atendente tentando executar ação exclusiva do proprietário.
- Empresa Básica tentando executar endpoint de CRM Premium.
- Requisição adulterada tentando alterar preço, desconto ou total.
- Reenvio de webhook ou confirmação de pedido para verificar idempotência.
