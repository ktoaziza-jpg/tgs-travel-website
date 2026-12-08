-- Назначение и снятие администраторов из админ-панели (вкладка «Клиенты»).
-- Запустить один раз в Supabase → SQL Editor (можно повторно — безопасно).

create or replace function public.admin_set_admin(p_user uuid, p_value boolean)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  -- себя снять нельзя — чтобы случайно не остаться без доступа
  if p_user = auth.uid() and not p_value then raise exception 'cannot_remove_self'; end if;
  update profiles set is_admin = p_value where id = p_user;
  if not found then raise exception 'user_not_found'; end if;
end;
$$;

revoke execute on function public.admin_set_admin(uuid, boolean) from public, anon;
grant execute on function public.admin_set_admin(uuid, boolean) to authenticated;
