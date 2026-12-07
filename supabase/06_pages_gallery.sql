-- Редактируемые тексты страниц (About Us, About Uzbekistan и др.) и фотогалерея.
-- Запустить один раз в SQL Editor (можно повторно — безопасно).

-- ---------- ТЕКСТЫ СТРАНИЦ ----------
-- Правки поверх исходных текстов страницы: page = 'about.html', key = 'about_title', lang = 'ru'
create table if not exists public.page_texts (
  page       text not null,
  key        text not null,
  lang       text not null check (lang in ('en','ru','fr','de','tr')),
  value      text not null,
  updated_at timestamptz not null default now(),
  primary key (page, key, lang)
);

-- ---------- ГАЛЕРЕЯ ----------
create table if not exists public.gallery (
  id          uuid primary key default gen_random_uuid(),
  image_url   text not null,
  year        int,
  category    text not null default 'excursion' check (category in ('excursion','exhibition','event','team','other')),
  caption     jsonb not null default '{}'::jsonb,   -- { "ru": "...", "en": "...", ... }
  sort_order  int not null default 100,
  created_at  timestamptz not null default now()
);
create index if not exists gallery_year_idx on public.gallery (year desc, sort_order, created_at desc);

alter table public.page_texts enable row level security;
alter table public.gallery    enable row level security;

drop policy if exists "page_texts read"  on public.page_texts;
drop policy if exists "page_texts admin" on public.page_texts;
create policy "page_texts read"  on public.page_texts for select using (true);
create policy "page_texts admin" on public.page_texts for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "gallery read"  on public.gallery;
drop policy if exists "gallery admin" on public.gallery;
create policy "gallery read"  on public.gallery for select using (true);
create policy "gallery admin" on public.gallery for all using (public.is_admin()) with check (public.is_admin());

grant select on public.page_texts, public.gallery to anon;
grant select, insert, update, delete on public.page_texts, public.gallery to authenticated;
grant all on public.page_texts, public.gallery to service_role;
