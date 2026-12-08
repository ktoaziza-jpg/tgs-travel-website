-- Супер-админ: владелец сайта, у которого никто из других админов не может забрать доступ.
-- Запустить один раз в Supabase → SQL Editor (можно повторно — безопасно).
-- Сначала должен быть выполнен 08_admin_roles.sql.

-- 1) Новый флаг в профиле. Менять его через сайт нельзя никому:
--    клиентам и админам разрешено править только имя, телефон и telegram (см. 04_grants.sql).
alter table public.profiles add column if not exists is_super_admin boolean not null default false;

-- 2) Назначение/снятие админов: супер-админа снять нельзя.
create or replace function public.admin_set_admin(p_user uuid, p_value boolean)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  -- себя снять нельзя — чтобы случайно не остаться без доступа
  if p_user = auth.uid() and not p_value then raise exception 'cannot_remove_self'; end if;
  if not p_value and exists (select 1 from profiles where id = p_user and is_super_admin) then
    raise exception 'protected_super_admin';
  end if;
  update profiles set is_admin = p_value where id = p_user;
  if not found then raise exception 'user_not_found'; end if;
end;
$$;

revoke execute on function public.admin_set_admin(uuid, boolean) from public, anon;
grant execute on function public.admin_set_admin(uuid, boolean) to authenticated;

-- 3) Страховка на уровне базы: любой запрос с сайта (от имени пользователя),
--    который пытается снять админку или флаг с супер-админа, будет отклонён.
--    В SQL Editor (без пользователя) владелец по-прежнему может всё поменять вручную.
create or replace function public.protect_super_admin()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is not null and old.is_super_admin
     and (not new.is_admin or not new.is_super_admin) then
    raise exception 'protected_super_admin';
  end if;
  if new.is_super_admin then new.is_admin := true; end if;
  return new;
end;
$$;

drop trigger if exists protect_super_admin on public.profiles;
create trigger protect_super_admin before update on public.profiles
for each row execute function public.protect_super_admin();

-- 4) Назначить себя супер-админом: впишите СВОЙ email, с которым входите на сайт,
--    уберите два минуса в начале строки ниже и выполните её.
-- update public.profiles set is_super_admin = true, is_admin = true where email = 'ВАШ_EMAIL';

-- Проверка: кто супер-админ
select email, is_admin, is_super_admin from public.profiles where is_super_admin;
