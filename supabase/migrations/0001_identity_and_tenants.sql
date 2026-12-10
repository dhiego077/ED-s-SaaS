-- ED's Eats — fundação multiempresa
-- Esta migração cria identidade, empresas e associações.
-- Não habilita cadastro público de empresas nem escrita direta pelo navegador.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 120),
  slug text not null unique check (slug = lower(slug) and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  status text not null default 'pending' check (status in ('pending', 'active', 'suspended', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tenant_memberships (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete restrict,
  user_id uuid not null references auth.users(id) on delete restrict,
  role text not null check (role in ('owner', 'manager', 'attendant')),
  status text not null default 'active' check (status in ('invited', 'active', 'suspended')),
  created_at timestamptz not null default now(),
  unique (tenant_id, user_id)
);

create index if not exists tenant_memberships_user_status_idx
  on public.tenant_memberships (user_id, status);

create index if not exists tenant_memberships_tenant_status_idx
  on public.tenant_memberships (tenant_id, status);

-- Trigger: cria um perfil mínimo quando o Supabase Auth registra um usuário.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), '')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Função auxiliar para políticas RLS. A associação é consultada pelo UID autenticado.
create or replace function public.is_active_tenant_member(target_tenant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.tenant_memberships tm
    where tm.tenant_id = target_tenant_id
      and tm.user_id = (select auth.uid())
      and tm.status = 'active'
  );
$$;

revoke all on function public.is_active_tenant_member(uuid) from public;
grant execute on function public.is_active_tenant_member(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.tenants enable row level security;
alter table public.tenant_memberships enable row level security;

-- Cada usuário só pode consultar/editar seu próprio perfil.
create policy "profiles_select_self"
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()));

create policy "profiles_update_self"
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Membros ativos podem consultar os dados básicos da própria empresa.
create policy "tenants_select_active_members"
  on public.tenants for select
  to authenticated
  using (public.is_active_tenant_member(id));

-- Usuários podem consultar somente as associações das empresas das quais fazem parte.
create policy "memberships_select_same_tenant"
  on public.tenant_memberships for select
  to authenticated
  using (public.is_active_tenant_member(tenant_id));

-- Intencionalmente não há policies de INSERT/UPDATE/DELETE para tenants ou memberships.
-- O onboarding e a gestão da equipe serão feitos por funções/rotas de servidor autorizadas.
-- Não conceder service_role ao navegador. Revisar grants e políticas antes de produção.
