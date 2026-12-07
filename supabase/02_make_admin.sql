-- Сделать пользователя администратором.
-- 1) Сначала создайте пользователя: Authentication → Users → Add user → Create new user
--    (email + пароль, галочка "Auto Confirm User").
-- 2) Замените email ниже на его email и запустите в SQL Editor.

update public.profiles
set is_admin = true
where email = 'ВАШ_EMAIL@example.com';

-- Проверка: должна появиться строка с is_admin = true
select id, email, is_admin from public.profiles where is_admin;
