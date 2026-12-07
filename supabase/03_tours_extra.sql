-- Дополнение к схеме: раздел туров и показ на главной.
-- Запустить один раз в SQL Editor (можно повторно — безопасно).

alter table public.tours add column if not exists category text not null default 'uzbekistan'
  check (category in ('uzbekistan','central-asia','worldwide'));
alter table public.tours add column if not exists show_on_home boolean not null default false;

create index if not exists tours_status_idx on public.tours (status, category, sort_order);
create index if not exists bookings_status_idx on public.bookings (status, created_at desc);
