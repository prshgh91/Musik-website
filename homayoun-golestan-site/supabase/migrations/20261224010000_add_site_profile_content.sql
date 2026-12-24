alter table public.site_profile add column if not exists content jsonb not null default '{}'::jsonb;
