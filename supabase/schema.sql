-- ============================================================
-- EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================
create type proposal_status as enum ('draft', 'sent', 'signed', 'paid');

-- ============================================================
-- PROFILES TABLE
-- Auto-created on signup via trigger
-- ============================================================
create table public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text not null,
  business_name text,
  full_name     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ============================================================
-- PROPOSALS TABLE
-- ============================================================
create table public.proposals (
  id                       uuid primary key default uuid_generate_v4(),
  user_id                  uuid not null references auth.users(id) on delete cascade,
  slug                     text not null unique,
  title                    text not null,
  client_name              text not null,
  client_email             text not null,
  status                   proposal_status not null default 'draft',
  content                  jsonb not null default '{}',
  amount_cents             integer not null default 0,
  stripe_session_id        text,
  stripe_payment_intent_id text,
  signed_at                timestamptz,
  paid_at                  timestamptz,
  signature_data           text,
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now()
);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger proposals_updated_at
  before update on public.proposals
  for each row execute procedure public.set_updated_at();

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- Auto-create profile on new user signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- INDEXES
-- ============================================================
create index proposals_slug_idx on public.proposals(slug);
create index proposals_user_id_idx on public.proposals(user_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Profiles
alter table public.profiles enable row level security;

create policy "profiles: owner select"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: owner update"
  on public.profiles for update
  using (auth.uid() = id);

-- Proposals
alter table public.proposals enable row level security;

create policy "proposals: owner all"
  on public.proposals for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Public read by slug (no auth required — slug is the secret URL)
create policy "proposals: public read by slug"
  on public.proposals for select
  using (true);
