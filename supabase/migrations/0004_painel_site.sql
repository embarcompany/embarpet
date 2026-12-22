-- Painel do site (/painel): visitas, etapas da análise, partes vistas e cliques.
-- Rodar uma vez no SQL Editor do Supabase, SÓ com o OK do Igor. Não altera a tabela `leads`.
-- Sem nome, telefone, e-mail, IP ou texto digitado. visit_id é sorteado e vale só para uma aba aberta.
-- Quem escreve e lê é só o servidor do site (chave secreta). RLS ligado e sem política: a chave pública não vê nada.

create table if not exists public.site_events (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  visit_id    uuid not null,
  device      text not null check (device in ('celular', 'computador')),
  channel     text not null,
  kind        text not null check (kind in ('page', 'section', 'click', 'step')),
  page        text not null,
  place       text,                 -- parte da página: "Primeira tela", "Rodapé", título da seção
  label       text,                 -- texto do botão clicado (escrito por nós, nunca pela pessoa)
  x           real check (x between 0 and 1),
  y           real check (y between 0 and 1),
  dead        boolean not null default false,  -- clicou onde não há botão
  has_button  boolean not null default false,  -- a parte vista tem botão de análise
  flow        text check (flow in ('form', 'maya', 'return')),
  step        text check (step in ('opened', 'route', 'pets', 'contact', 'sent', 'failed', 'offered', 'continued', 'restarted'))
);

create index if not exists site_events_created_idx on public.site_events (created_at);
create index if not exists site_events_visit_idx   on public.site_events (visit_id);
create index if not exists site_events_page_idx    on public.site_events (page, created_at) where kind in ('section', 'click');

alter table public.site_events enable row level security;

-- Tentativas de entrar no painel, para barrar quem chuta senha. Endereço cifrado, apagado em 1 dia.
create table if not exists public.painel_tentativas (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  ip_hash     text not null
);
create index if not exists painel_tentativas_idx on public.painel_tentativas (ip_hash, created_at);
alter table public.painel_tentativas enable row level security;

-- Prazo de guarda: cliques e partes vistas, 90 dias; visitas e etapas, 200 dias
-- (o painel compara 90 dias com os 90 anteriores).
create or replace function public.painel_limpar() returns void
language sql set search_path = '' as $$
  delete from public.site_events where created_at < now() - interval '200 days';
  delete from public.site_events where kind in ('section', 'click') and created_at < now() - interval '91 days';
  delete from public.painel_tentativas where created_at < now() - interval '1 day';
$$;

-- Grava um pacote de eventos já conferido pelo servidor.
create or replace function public.painel_gravar(p_visit uuid, p_device text, p_channel text, p_events jsonb) returns integer
language plpgsql set search_path = '' as $$
declare
  n integer;
begin
  -- O banco dos contatos é o mesmo: para muito antes de encher, para nunca atrapalhar um lead.
  if pg_total_relation_size('public.site_events') > 300 * 1024 * 1024 then return 0; end if;
  if (select count(*) from public.site_events where visit_id = p_visit) > 1500 then return 0; end if;

  insert into public.site_events (visit_id, device, channel, kind, page, place, label, x, y, dead, has_button, flow, step)
  select p_visit, p_device, p_channel, e.kind, e.page, e.place, e.label, e.x, e.y,
         coalesce(e.dead, false), coalesce(e.button, false), e.flow, e.step
  from jsonb_to_recordset(p_events) as e(kind text, page text, place text, label text, x real, y real, dead boolean, button boolean, flow text, step text);
  get diagnostics n = row_count;

  if random() < 0.02 then perform public.painel_limpar(); end if;
  return n;
end $$;

-- Conta a tentativa e devolve quantas houve nos últimos 15 minutos.
create or replace function public.painel_tentativa(p_ip text) returns integer
language plpgsql set search_path = '' as $$
begin
  insert into public.painel_tentativas (ip_hash) values (p_ip);
  return (select count(*) from public.painel_tentativas where ip_hash = p_ip and created_at > now() - interval '15 minutes');
end $$;

create or replace function public.painel_tentativa_ok(p_ip text) returns void
language sql set search_path = '' as $$
  delete from public.painel_tentativas where ip_hash = p_ip;
$$;

-- Números do painel. O período anterior vai até a mesma hora do dia, para comparar igual com igual.
create or replace function public.painel_resumo(p_dias integer, p_aparelho text default null) returns jsonb
language sql stable set search_path = '' as $$
with lim as (
  select (date_trunc('day', now() at time zone 'America/Sao_Paulo') - make_interval(days => p_dias - 1)) at time zone 'America/Sao_Paulo' as ini
), ev as materialized (
  select e.* from public.site_events e, lim
  where e.created_at >= lim.ini and (p_aparelho is null or e.device = p_aparelho)
), ant as (
  select e.visit_id, e.kind, e.flow, e.step from public.site_events e, lim
  where e.created_at >= lim.ini - make_interval(days => p_dias) and e.created_at < now() - make_interval(days => p_dias)
    and e.kind in ('page', 'step') and (p_aparelho is null or e.device = p_aparelho)
), visita as (
  select visit_id, min(channel) as channel from ev where kind = 'page' group by 1
), etapa as (
  -- Quem chegou numa etapa passou pelas anteriores, mesmo que tenha aceitado a medição no meio.
  select visit_id, flow, max(case
      when step = 'sent' then 5
      when step in ('contact', 'failed') then 4
      when flow = 'form' then case step when 'pets' then 3 when 'route' then 2 else 1 end
      else case step when 'route' then 3 when 'pets' then 2 else 1 end end) as ate
  from ev where kind = 'step' and flow in ('form', 'maya') group by 1, 2
), abriu as (select distinct visit_id from etapa),
enviou as (select visit_id, min((created_at at time zone 'America/Sao_Paulo')::date) as d from ev where kind = 'step' and step = 'sent' group by 1),
pg as (
  select page,
    count(distinct visit_id) filter (where kind = 'page') as v,
    count(distinct visit_id) filter (where kind = 'step' and flow in ('form', 'maya')) as a,
    count(distinct visit_id) filter (where kind = 'step' and step = 'sent') as e
  from ev where kind in ('page', 'step') group by page having bool_or(kind = 'page')
), lugar as (
  select place, count(distinct visit_id) as v, bool_or(has_button) as b from ev where kind = 'section' group by 1
), uso as (
  select place, count(distinct visit_id) as a, count(distinct visit_id) filter (where step = 'sent') as e
  from ev where kind = 'step' and flow in ('form', 'maya') group by 1
), volta as (
  select visit_id, bool_or(step = 'continued') as co, bool_or(step = 'restarted') as re
  from ev where kind = 'step' and flow = 'return' group by 1
), dia as (
  select g::date as d, (select count(*) from enviou where enviou.d = g::date) as e
  from lim, generate_series((lim.ini at time zone 'America/Sao_Paulo')::date, (now() at time zone 'America/Sao_Paulo')::date, interval '1 day') g
), contato as (
  select l.destination from public.leads l, lim
  where l.created_at >= lim.ini and (p_aparelho is null or (case when l.device = 'computador' then 'computador' else 'celular' end) = p_aparelho)
)
select jsonb_build_object(
  'desde', (select min(created_at) from public.site_events),
  'comparavel', coalesce((select min(created_at) from public.site_events) <= (select ini from lim) - make_interval(days => p_dias), false),
  'V', (select count(*) from visita),
  'A', (select count(*) from abriu),
  'S', (select count(*) from enviou),
  'antes', jsonb_build_object(
    'V', (select count(distinct visit_id) from ant where kind = 'page'),
    'S', (select count(distinct visit_id) from ant where step = 'sent')),
  'form', (select jsonb_agg((select count(*) from etapa where flow = 'form' and ate >= n) order by n) from generate_series(1, 5) n),
  'maya', (select jsonb_agg((select count(*) from etapa where flow = 'maya' and ate >= n) order by n) from generate_series(1, 5) n),
  'volta', (select jsonb_build_object('vi', count(*), 'co', count(*) filter (where co), 're', count(*) filter (where re),
      'en', count(*) filter (where exists (select 1 from enviou e where e.visit_id = volta.visit_id))) from volta),
  'paginas', coalesce((select jsonb_agg(jsonb_build_object('page', page, 'v', v, 'a', a, 'e', e) order by v desc) from pg), '[]'),
  'botoes', coalesce((select jsonb_agg(jsonb_build_object('nome', x.place, 'v', x.v, 'a', x.a, 'e', x.e) order by x.v desc) from (
      select coalesce(l.place, u.place) as place, greatest(coalesce(l.v, 0), coalesce(u.a, 0)) as v, coalesce(u.a, 0) as a, coalesce(u.e, 0) as e
      from lugar l full join uso u using (place) where l.b or u.a > 0 order by 2 desc limit 60) x), '[]'),
  'canais', coalesce((select jsonb_agg(jsonb_build_object('nome', c.channel, 'v', c.v, 'e', c.e)) from (
      select channel, count(*) as v, count(*) filter (where exists (select 1 from enviou e where e.visit_id = visita.visit_id)) as e from visita group by 1) c), '[]'),
  'dias', (select jsonb_agg(jsonb_build_object('d', d, 'e', e) order by d) from dia),
  'contatos', (select count(*) from contato),
  'destinos', coalesce((select jsonb_agg(jsonb_build_array(d.destination, d.n) order by d.n desc) from (
      select destination, count(*) as n from contato where destination is not null group by 1) d), '[]')
);
$$;

-- Mapa de calor de uma página, num aparelho.
create or replace function public.painel_mapa(p_dias integer, p_aparelho text, p_pagina text) returns jsonb
language sql stable set search_path = '' as $$
with ev as materialized (
  select e.* from public.site_events e
  where e.created_at >= (date_trunc('day', now() at time zone 'America/Sao_Paulo') - make_interval(days => p_dias - 1)) at time zone 'America/Sao_Paulo'
    and e.page = p_pagina and e.device = p_aparelho
)
select jsonb_build_object(
  'visitas', (select count(distinct visit_id) from ev where kind = 'page'),
  'partes', coalesce((select jsonb_object_agg(place, n) from (select place, count(distinct visit_id) as n from ev where kind = 'section' and place is not null group by 1) s), '{}'),
  'pontos', coalesce((select jsonb_agg(jsonb_build_array(place, x, y, c)) from (
      select place, (round((x * 50)::numeric) / 50)::real as x, (round((y * 50)::numeric) / 50)::real as y, count(*) as c
      from ev where kind = 'click' and x is not null group by 1, 2, 3 order by 4 desc limit 1500) p), '[]'),
  'mais', coalesce((select jsonb_agg(jsonb_build_array(label, c) order by c desc) from (
      select label, count(*) as c from ev where kind = 'click' and not dead and label is not null group by 1 order by 2 desc limit 8) m), '[]'),
  'mortos', coalesce((select jsonb_agg(jsonb_build_array(label, c) order by c desc) from (
      select label, count(*) as c from ev where kind = 'click' and dead and label is not null group by 1 order by 2 desc limit 5) d), '[]')
);
$$;

-- O Supabase libera tabelas e funções novas para a chave pública por padrão: fecha tudo.
revoke all on public.site_events, public.painel_tentativas from public, anon, authenticated;
revoke execute on function
  public.painel_limpar(), public.painel_gravar(uuid, text, text, jsonb), public.painel_tentativa(text), public.painel_tentativa_ok(text),
  public.painel_resumo(integer, text), public.painel_mapa(integer, text, text)
  from public, anon, authenticated;
grant select, insert, delete on public.site_events, public.painel_tentativas to service_role;
grant execute on function
  public.painel_limpar(), public.painel_gravar(uuid, text, text, jsonb), public.painel_tentativa(text), public.painel_tentativa_ok(text),
  public.painel_resumo(integer, text), public.painel_mapa(integer, text, text)
  to service_role;
