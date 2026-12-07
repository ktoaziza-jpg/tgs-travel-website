-- Блог: статьи пишутся в админке (вкладка «Блог») на русском, остальные языки — автоперевод.
-- Запустить один раз в SQL Editor (можно повторно — безопасно).

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  status       text not null default 'draft' check (status in ('draft','published')),
  cover_image  text,
  content      jsonb not null default '{}'::jsonb,  -- { "ru": { "title", "excerpt", "body" }, "en": {...}, ... }
  published_at timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists posts_pub_idx on public.posts (status, published_at desc);

alter table public.posts enable row level security;

drop policy if exists "posts read"  on public.posts;
drop policy if exists "posts admin" on public.posts;
create policy "posts read"  on public.posts for select using (status = 'published' or public.is_admin());
create policy "posts admin" on public.posts for all using (public.is_admin()) with check (public.is_admin());

grant select on public.posts to anon;
grant select, insert, update, delete on public.posts to authenticated;
grant all on public.posts to service_role;
