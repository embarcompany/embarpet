-- Backup de todo lead do site. Rodar uma vez no SQL Editor do Supabase.
-- Quem escreve é só a função /api/public/leads (chave secreta, no servidor).
-- RLS ligado e sem política: a chave pública (anon) não lê nem escreve nada.

create table if not exists public.leads (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),

  -- a viagem
  origin          text,
  destination     text,
  period          text,
  direction       text,
  species         text,
  size            text,                     -- peso em kg (um por pet, separados por vírgula)
  breed           text,
  pet_name        text,
  urgent          boolean not null default false,  -- viagem em menos de 30 dias

  -- o contato
  name            text not null,
  phone           text not null,            -- só dígitos, com DDI (ex.: 5511999998888)
  email           text,

  -- LGPD
  consent         boolean not null,
  consent_text    text not null,
  consent_at      timestamptz not null default now(),

  -- de onde veio
  source          text not null,            -- ponto do site (hero, destination_eua_hero, whatsapp_chat...)
  page            text,
  locale          text,
  attribution     jsonb not null default '{}'::jsonb,  -- utm_*, gclid, fbclid, fbp, fbc, referrer, landing
  ip_hash         text,
  user_agent      text,

  -- CRM (smbot)
  crm_status      text not null default 'pendente'
                  check (crm_status in ('pendente', 'enviado', 'erro', 'desligado', 'duplicado')),
  crm_attempts    integer not null default 0,
  crm_response    jsonb,
  crm_sent_at     timestamptz,

  -- quantas vezes a mesma pessoa mandou de novo em 24 h
  resubmissions   integer not null default 0
);

create index if not exists leads_phone_created_idx on public.leads (phone, created_at desc);
create index if not exists leads_ip_created_idx    on public.leads (ip_hash, created_at desc);
create index if not exists leads_crm_status_idx    on public.leads (crm_status) where crm_status in ('pendente', 'erro');

alter table public.leads enable row level security;

create or replace function public.leads_touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists leads_touch_updated_at on public.leads;
create trigger leads_touch_updated_at before update on public.leads
  for each row execute function public.leads_touch_updated_at();

-- Visão pra equipe abrir como planilha no Table Editor.
create or replace view public.leads_planilha
with (security_invoker = true) as
select
  to_char(created_at at time zone 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI') as recebido,
  name as nome,
  '+' || phone as whatsapp,
  email,
  origin as origem,
  destination as destino,
  period as quando,
  species as pet,
  breed as raca,
  size as peso_kg,
  case when urgent then 'sim' else '' end as urgente,
  source as ponto_do_site,
  attribution ->> 'utm_source'   as utm_source,
  attribution ->> 'utm_campaign' as utm_campaign,
  crm_status as crm,
  resubmissions as reenvios
from public.leads
order by created_at desc;
