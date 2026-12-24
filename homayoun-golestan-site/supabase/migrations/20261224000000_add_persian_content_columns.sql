-- already applied to the live project (add_persian_content_columns)
alter table public.site_profile add column if not exists biography_fa text;
alter table public.works add column if not exists title_fa text, add column if not exists description_fa text;
alter table public.timeline_events add column if not exists title_fa text, add column if not exists location_fa text, add column if not exists description_fa text;
alter table public.courses add column if not exists title_fa text, add column if not exists summary_fa text, add column if not exists duration_fa text, add column if not exists format_fa text;
alter table public.blog_posts add column if not exists title_fa text, add column if not exists excerpt_fa text, add column if not exists content_fa text;
