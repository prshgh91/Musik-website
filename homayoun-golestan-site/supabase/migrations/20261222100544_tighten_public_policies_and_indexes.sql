-- Public access is anonymous-only. Authenticated admin access remains covered by the admin ALL policies.
alter policy "Public can read artist profile" on public.site_profile to anon;
alter policy "Public can read visible social links" on public.social_links to anon;
alter policy "Public can read published works" on public.works to anon;
alter policy "Public can read media for published works" on public.work_media to anon;
alter policy "Public can read links for published works" on public.work_links to anon;
alter policy "Public can read published timeline" on public.timeline_events to anon;
alter policy "Public can read published courses" on public.courses to anon;
alter policy "Public can read modules of published courses" on public.course_modules to anon;
alter policy "Public can read sessions of published courses" on public.course_sessions to anon;
alter policy "Public can read published blog posts" on public.blog_posts to anon;
alter policy "Visitors can submit course interest" on public.course_interest_submissions to anon;
alter policy "Visitors can send contact messages" on public.contact_messages to anon;

-- Cover foreign keys used by content relations and lookup queries.
create index if not exists idx_course_interest_submissions_course_id on public.course_interest_submissions(course_id);
create index if not exists idx_course_modules_course_id on public.course_modules(course_id);
create index if not exists idx_course_sessions_course_id on public.course_sessions(course_id);
create index if not exists idx_work_links_work_id on public.work_links(work_id);
create index if not exists idx_work_media_work_id on public.work_media(work_id);
