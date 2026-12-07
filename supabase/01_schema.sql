-- =====================================================================
-- TGS Travel — схема базы данных
-- Как запустить: Supabase → SQL Editor → New query → вставить весь файл → Run
-- Файл можно запускать повторно: он ничего не удаляет.
-- =====================================================================

-- ---------- ПРОФИЛИ КЛИЕНТОВ ----------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text,
  full_name     text,
  phone         text,
  telegram      text,
  is_admin      boolean not null default false,
  bonus_balance numeric(12,2) not null default 0,
  created_at    timestamptz not null default now()
);

-- Админ? (используется в правилах доступа)
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- При регистрации автоматически создаём профиль
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone, telegram)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'telegram'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- ТУРЫ ----------
-- content хранит тексты по языкам: { "ru": {...}, "en": {...}, "fr": {...}, "de": {...}, "tr": {...} }
-- Поля внутри языка: title, cities_line, short_desc,
--   where_p, where_list[], who_p, who_list[], why_p, why_list[],
--   join_badge, join_title, join_p, duration_note, price_note, group_note,
--   days[{title, items[]}], city_texts[], faq[{q, a}]
create table if not exists public.tours (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null,
  status         text not null default 'draft' check (status in ('draft','published','hidden')),
  price          numeric(12,2) not null default 0,
  duration_days  int,
  group_size     text,                       -- например "2-8"
  discount       text,                       -- например "-15%"
  cover_image    text,                       -- фото карточки и шапки
  main_image     text,                       -- большое фото под шапкой
  gallery        jsonb not null default '[]'::jsonb,  -- доп. фото для описаний городов
  route          jsonb not null default '[]'::jsonb,  -- [{ "key","lat","lng","names":{"ru","en",...} }]
  content        jsonb not null default '{}'::jsonb,
  sort_order     int not null default 100,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ---------- БРОНИРОВАНИЯ ----------
create table if not exists public.bookings (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references public.profiles(id) on delete set null,
  tour_id         uuid references public.tours(id) on delete set null,
  tour_title      text,
  people          int not null default 1 check (people between 1 and 50),
  travel_date     date,
  comment         text,
  total_price     numeric(12,2) not null default 0,   -- цена до бонусов
  bonus_used      numeric(12,2) not null default 0,   -- оплачено бонусами
  cashback_amount numeric(12,2) not null default 0,   -- начислено после оплаты
  status          text not null default 'new' check (status in ('new','confirmed','paid','cancelled')),
  created_at      timestamptz not null default now()
);

-- ---------- ИСТОРИЯ БОНУСОВ ----------
create table if not exists public.bonus_transactions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  booking_id  uuid references public.bookings(id) on delete set null,
  amount      numeric(12,2) not null,          -- + начисление, − списание
  kind        text not null check (kind in ('cashback','spend','refund','manual')),
  note        text,
  created_at  timestamptz not null default now()
);

-- ---------- НАСТРОЙКИ ----------
create table if not exists public.settings (
  key   text primary key,
  value jsonb not null
);
insert into public.settings (key, value) values
  ('cashback_percent', '5'::jsonb),
  ('max_bonus_share',  '0.5'::jsonb)            -- бонусами можно оплатить до 50% тура
on conflict (key) do nothing;

-- ---------- TELEGRAM-БОТ ----------
create table if not exists public.telegram_admins (
  tg_id    bigint primary key,
  name     text,
  added_at timestamptz not null default now()
);

create table if not exists public.bot_sessions (
  tg_id      bigint primary key,
  state      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- =====================================================================
-- ЛОГИКА БОНУСОВ
-- =====================================================================

-- Бронирование клиентом (цена и бонусы считаются на сервере, подделать нельзя)
create or replace function public.create_booking(
  p_tour_id uuid, p_people int, p_travel_date date, p_comment text, p_use_bonus numeric default 0
) returns uuid
language plpgsql security definer set search_path = public
as $$
declare
  v_uid     uuid := auth.uid();
  v_tour    public.tours;
  v_total   numeric;
  v_balance numeric;
  v_share   numeric := coalesce((select (value)::text::numeric from settings where key='max_bonus_share'), 0.5);
  v_bonus   numeric := 0;
  v_id      uuid;
begin
  if v_uid is null then raise exception 'not_authenticated'; end if;
  select * into v_tour from tours where id = p_tour_id and status = 'published';
  if not found then raise exception 'tour_not_found'; end if;
  if p_people is null or p_people < 1 or p_people > 50 then raise exception 'bad_people'; end if;

  v_total := v_tour.price * p_people;

  select bonus_balance into v_balance from profiles where id = v_uid for update;
  if coalesce(p_use_bonus,0) > 0 then
    v_bonus := least(p_use_bonus, v_balance, round(v_total * v_share, 2));
  end if;

  insert into bookings (user_id, tour_id, tour_title, people, travel_date, comment, total_price, bonus_used)
  values (v_uid, v_tour.id, coalesce(v_tour.content->'ru'->>'title', v_tour.content->'en'->>'title', v_tour.slug),
          p_people, p_travel_date, left(p_comment, 1000), v_total, v_bonus)
  returning id into v_id;

  if v_bonus > 0 then
    update profiles set bonus_balance = bonus_balance - v_bonus where id = v_uid;
    insert into bonus_transactions (user_id, booking_id, amount, kind, note)
    values (v_uid, v_id, -v_bonus, 'spend', 'Оплата части тура бонусами');
  end if;

  return v_id;
end;
$$;

-- Смена статуса бронирования: начисляет кэшбэк при "paid", возвращает бонусы при "cancelled"
create or replace function public.on_booking_status_change()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  v_pct numeric := coalesce((select (value)::text::numeric from settings where key='cashback_percent'), 5);
  v_cb  numeric;
begin
  if new.user_id is null or new.status = old.status then return new; end if;

  -- оплачено → кэшбэк с реально оплаченной суммы
  if new.status = 'paid' and old.status <> 'paid' and new.cashback_amount = 0 then
    v_cb := round((new.total_price - new.bonus_used) * v_pct / 100, 2);
    if v_cb > 0 then
      new.cashback_amount := v_cb;
      update profiles set bonus_balance = bonus_balance + v_cb where id = new.user_id;
      insert into bonus_transactions (user_id, booking_id, amount, kind, note)
      values (new.user_id, new.id, v_cb, 'cashback', 'Кэшбэк ' || v_pct || '% за тур ' || coalesce(new.tour_title,''));
    end if;
  end if;

  -- отмена → вернуть списанные бонусы и забрать начисленный кэшбэк
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    if new.bonus_used > 0 then
      update profiles set bonus_balance = bonus_balance + new.bonus_used where id = new.user_id;
      insert into bonus_transactions (user_id, booking_id, amount, kind, note)
      values (new.user_id, new.id, new.bonus_used, 'refund', 'Возврат бонусов при отмене');
    end if;
    if new.cashback_amount > 0 then
      update profiles set bonus_balance = bonus_balance - new.cashback_amount where id = new.user_id;
      insert into bonus_transactions (user_id, booking_id, amount, kind, note)
      values (new.user_id, new.id, -new.cashback_amount, 'manual', 'Отмена кэшбэка при отмене тура');
      new.cashback_amount := 0;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists booking_status_change on public.bookings;
create trigger booking_status_change
  before update of status on public.bookings
  for each row execute function public.on_booking_status_change();

-- Ручная корректировка бонусов админом
create or replace function public.admin_adjust_bonus(p_user uuid, p_amount numeric, p_note text)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  update profiles set bonus_balance = bonus_balance + p_amount where id = p_user;
  insert into bonus_transactions (user_id, amount, kind, note) values (p_user, p_amount, 'manual', p_note);
end;
$$;

-- updated_at для туров
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end; $$;
drop trigger if exists tours_touch on public.tours;
create trigger tours_touch before update on public.tours
  for each row execute function public.touch_updated_at();

-- =====================================================================
-- ПРАВА ДОСТУПА (Row Level Security)
-- =====================================================================
alter table public.profiles           enable row level security;
alter table public.tours              enable row level security;
alter table public.bookings           enable row level security;
alter table public.bonus_transactions enable row level security;
alter table public.settings           enable row level security;
alter table public.telegram_admins    enable row level security;
alter table public.bot_sessions       enable row level security;

-- profiles: клиент видит себя, админ — всех
drop policy if exists "profiles self read"   on public.profiles;
drop policy if exists "profiles self update" on public.profiles;
drop policy if exists "profiles admin all"   on public.profiles;
create policy "profiles self read"   on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles self update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles admin all"   on public.profiles for all using (public.is_admin()) with check (public.is_admin());
-- клиент может менять только имя/телефон/telegram (не баланс и не is_admin)
revoke update on public.profiles from authenticated, anon;
grant  update (full_name, phone, telegram) on public.profiles to authenticated;

-- tours: опубликованные видят все, админ — всё
drop policy if exists "tours public read" on public.tours;
drop policy if exists "tours admin all"   on public.tours;
create policy "tours public read" on public.tours for select using (status = 'published' or public.is_admin());
create policy "tours admin all"   on public.tours for all using (public.is_admin()) with check (public.is_admin());

-- bookings: клиент видит свои (создаёт через create_booking), админ — все
drop policy if exists "bookings own read"  on public.bookings;
drop policy if exists "bookings admin all" on public.bookings;
create policy "bookings own read"  on public.bookings for select using (user_id = auth.uid() or public.is_admin());
create policy "bookings admin all" on public.bookings for all using (public.is_admin()) with check (public.is_admin());

-- bonus_transactions: клиент видит свои, админ — все
drop policy if exists "bonus own read"  on public.bonus_transactions;
drop policy if exists "bonus admin all" on public.bonus_transactions;
create policy "bonus own read"  on public.bonus_transactions for select using (user_id = auth.uid() or public.is_admin());
create policy "bonus admin all" on public.bonus_transactions for all using (public.is_admin()) with check (public.is_admin());

-- settings: читают все, меняет админ
drop policy if exists "settings read"  on public.settings;
drop policy if exists "settings admin" on public.settings;
create policy "settings read"  on public.settings for select using (true);
create policy "settings admin" on public.settings for all using (public.is_admin()) with check (public.is_admin());

-- telegram_admins: только админ сайта; bot_sessions — только сервер (бот)
drop policy if exists "tg admins admin" on public.telegram_admins;
create policy "tg admins admin" on public.telegram_admins for all using (public.is_admin()) with check (public.is_admin());

grant execute on function public.create_booking(uuid,int,date,text,numeric) to authenticated;
grant execute on function public.admin_adjust_bonus(uuid,numeric,text) to authenticated;

-- =====================================================================
-- ХРАНИЛИЩЕ ФОТО ТУРОВ
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('tour-images', 'tour-images', true)
on conflict (id) do nothing;

drop policy if exists "tour images public read"  on storage.objects;
drop policy if exists "tour images admin write"  on storage.objects;
drop policy if exists "tour images admin update" on storage.objects;
drop policy if exists "tour images admin delete" on storage.objects;
create policy "tour images public read"  on storage.objects for select using (bucket_id = 'tour-images');
create policy "tour images admin write"  on storage.objects for insert with check (bucket_id = 'tour-images' and public.is_admin());
create policy "tour images admin update" on storage.objects for update using (bucket_id = 'tour-images' and public.is_admin());
create policy "tour images admin delete" on storage.objects for delete using (bucket_id = 'tour-images' and public.is_admin());
