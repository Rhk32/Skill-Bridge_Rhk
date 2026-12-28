-- Partner courses and the owner's side (Supabase). Run once after accounts.sql, as one migration.
-- Who may open the admin page. Nobody can add themselves: rows are written only in the Supabase dashboard, for example
--   insert into public.admins (user_id) select id from auth.users where email = '<the owner''s email>';
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;
create policy "see own admin row" on public.admins for select to authenticated using ((select auth.uid()) = user_id);

-- A course of a partner platform. Learners see it only while it is live.
create table public.partner_courses (
  id uuid primary key default gen_random_uuid(),
  sector text not null check (sector ~ '^[a-z0-9-]{2,40}$'),
  level smallint not null check (level between 1 and 3),
  platform text not null check (char_length(platform) between 2 and 60),
  title text not null check (char_length(title) between 3 and 140),
  url text not null check (url ~ '^https://' and char_length(url) <= 500),
  price integer not null check (price between 1 and 1000000),            -- BDT
  discount smallint not null check (discount between 0 and 90),          -- percent off with our code
  code text not null check (code ~ '^[A-Z0-9-]{3,24}$'),
  live boolean not null default false,
  created_at timestamptz not null default now()
);
create index partner_courses_sector on public.partner_courses (sector) where live;
alter table public.partner_courses enable row level security;
revoke all on public.partner_courses from anon, authenticated;
grant select on public.partner_courses to anon;
grant select, insert, update, delete on public.partner_courses to authenticated;
create policy "visitors see live courses" on public.partner_courses for select to anon using (live);
create policy "learners see live courses, admins all" on public.partner_courses for select to authenticated using (live or exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins add courses" on public.partner_courses for insert to authenticated with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins change courses" on public.partner_courses for update to authenticated using (exists (select 1 from public.admins a where a.user_id = (select auth.uid()))) with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins remove courses" on public.partner_courses for delete to authenticated using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- How many learners joined a course with our code in one month, as the partner reported it. No learner is named here.
-- Price and discount are copied, so an old month keeps its sums when the price changes later. The share itself is worked out
-- by the server (services/partner-share.mjs), never in a page.
create table public.partner_joins (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.partner_courses (id) on delete restrict,
  month date not null check (extract(day from month) = 1),
  students integer not null check (students between 1 and 100000),
  price integer not null check (price between 1 and 1000000),
  discount smallint not null check (discount between 0 and 90),
  created_at timestamptz not null default now(),
  unique (course_id, month)
);
alter table public.partner_joins enable row level security;
revoke all on public.partner_joins from anon, authenticated;
grant select, insert, delete on public.partner_joins to authenticated;
create policy "admins see joins" on public.partner_joins for select to authenticated using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins add joins" on public.partner_joins for insert to authenticated with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins remove joins" on public.partner_joins for delete to authenticated using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
