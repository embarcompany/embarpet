-- De onde o lead veio (pedido do Igor, 16/12/2026): página do envio, primeira página da visita,
-- de onde chegou, UTMs, canal e aparelho. Tudo opcional: lead antigo fica com vazio.
-- Os mesmos dados continuam também dentro de `attribution` (cópia bruta do navegador).

alter table public.leads
  add column if not exists page_label     text,  -- "Destino: Portugal", "Pet Luxo", "Home (inglês)"
  add column if not exists page_title     text,  -- título da aba na hora do envio
  add column if not exists landing_page   text,  -- primeira página da visita (caminho + query)
  add column if not exists landing_label  text,
  add column if not exists referrer       text,  -- só o domínio de onde chegou (google.com, instagram.com)
  add column if not exists utm_source     text,
  add column if not exists utm_medium     text,
  add column if not exists utm_campaign   text,
  add column if not exists utm_content    text,
  add column if not exists utm_term       text,
  add column if not exists gclid          text,
  add column if not exists fbclid         text,
  add column if not exists channel        text,  -- Google Ads, Meta Ads, Busca orgânica, Direto...
  add column if not exists device         text,  -- celular, tablet, computador
  add column if not exists origin_summary text;  -- a frase que vai para o CRM

create index if not exists leads_channel_idx on public.leads (channel, created_at desc);
create index if not exists leads_utm_campaign_idx on public.leads (utm_campaign) where utm_campaign is not null;
