# Decisão técnica inicial — ED's Eats

**Status:** stack escolhida e aprovada para a implementação inicial. A arquitetura será reavaliada após a prova de conceito e antes da produção.

## Stack

| Camada | Tecnologia | Motivo |
|---|---|---|
| Banco de dados | Supabase PostgreSQL | Dados relacionais, integridade, transações e consultas analíticas |
| Autenticação | Supabase Auth | Cadastro, login, recuperação e sessão |
| Isolamento | PostgreSQL RLS | Políticas aplicadas no banco, não apenas na interface |
| Arquivos | Supabase Storage | Logos, banners e fotos com políticas por empresa |
| Operações privilegiadas | Edge Functions / funções SQL controladas | Validar permissões, preços, estoque, pagamentos e plano no servidor |
| Interface | React + TypeScript + Vite | Aplicação modular e tipada, separada da página institucional |
| Versionamento do banco | Supabase CLI + migrations SQL | Mudanças rastreáveis e reproduzíveis |

## Por que PostgreSQL/Supabase

O domínio do produto é fortemente relacional: empresas têm membros, produtos, categorias, pedidos, itens, clientes, pagamentos e movimentações de estoque. PostgreSQL oferece chaves estrangeiras, transações, restrições e consultas SQL que ajudam a manter esses vínculos consistentes e gerar relatórios.

O Supabase reúne PostgreSQL, autenticação, armazenamento e funções em uma plataforma. O controle de acesso por Row Level Security (RLS) permite aplicar o isolamento multiempresa no próprio banco. A aplicação ainda deverá validar autorização no servidor; RLS é uma camada de defesa, não motivo para expor chaves privilegiadas.

## Separação de aplicações

- A raiz do repositório continua sendo o site institucional publicado no GitHub Pages.
- A aplicação autenticada ficará em `app/`, com seu próprio `package.json` e ponto de entrada.
- As migrações do banco ficarão em `supabase/migrations/`.
- A loja pública de cada estabelecimento será uma área da aplicação, não uma cópia independente do sistema.
- O projeto atual da ED's Lanchonete permanece intocado.

## Segurança obrigatória

1. Toda tabela pertencente a uma loja terá `tenant_id`.
2. O tenant ativo será obtido a partir da associação autenticada do usuário, nunca confiado apenas por um valor enviado pelo navegador.
3. RLS será habilitado em todas as tabelas expostas pela API.
4. Chaves `service_role`, senhas e segredos nunca serão incluídos no frontend ou no Git.
5. Criação de empresa, convite de equipe, alterações de plano e operações críticas serão executadas por fluxo validado no servidor.
6. Valores, descontos, frete, pagamento e baixa de estoque serão recalculados/validados no servidor.
7. Antes de produção, haverá testes de acesso cruzado entre duas empresas e testes por papel.

## Custos e limites

O desenvolvimento começará em ambiente de teste, sem dados reais. Antes de abrir a operação, vamos conferir os limites e preços atuais do Supabase, configurar ambientes separados e avaliar backups, logs, monitoramento e política de retenção. Não presumir que o plano gratuito é adequado para produção.

## Critério para seguir

A stack será considerada validada quando conseguirmos:
- criar duas empresas de teste;
- associar usuários e papéis;
- provar que um usuário de uma empresa não lê nem altera dados da outra;
- executar consultas de vendas e estoque com integridade;
- demonstrar recuperação de acesso e fluxo de sessão.
