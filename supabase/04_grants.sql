-- Права доступа к таблицам для сайта (в новых проектах Supabase их нужно выдать явно).
-- Что именно видит каждый пользователь, по-прежнему решают правила RLS из 01_schema.sql.
-- Запустить один раз в SQL Editor (можно повторно — безопасно).

grant usage on schema public to anon, authenticated, service_role;

-- Посетители сайта (без входа): только опубликованные туры и настройки
grant select on public.tours, public.settings to anon;

-- Вошедшие пользователи (клиенты и админы)
grant select, insert, update, delete on public.tours, public.bookings, public.bonus_transactions,
  public.settings, public.telegram_admins to authenticated;
grant select on public.profiles to authenticated;
-- профили: клиент может менять только имя/телефон/telegram (баланс и права — нет)
revoke update on public.profiles from authenticated, anon;
grant update (full_name, phone, telegram) on public.profiles to authenticated;

-- Сервер (Telegram-бот)
grant all on all tables in schema public to service_role;

-- Функции
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.create_booking(uuid, int, date, text, numeric) to authenticated;
grant execute on function public.admin_adjust_bonus(uuid, numeric, text) to authenticated;
