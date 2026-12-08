-- Убираем «бесплатный аудиогид» с сайта: в программе тура вместо него теперь кэшбэк 5% на счёт TGS.
-- Запустить один раз в Supabase → SQL Editor. Можно повторно — ничего не сломается.

-- 1) Пункт «Включено» в турах (5 языков)
update public.tours
set content = replace(replace(replace(replace(replace(content::text,
    'Free audio guide & 24/7 local TGS Travel support', '5% cashback to your TGS account & 24/7 local TGS Travel support'),
    'Бесплатный аудиогид и круглосуточная поддержка TGS Travel', 'Кэшбэк 5% на счёт TGS и круглосуточная поддержка TGS Travel'),
    'Audioguide gratuit & assistance TGS Travel 24/7', '5 % de cashback sur votre compte TGS & assistance TGS Travel 24/7'),
    'Kostenloser Audioguide & 24/7-Betreuung durch TGS Travel', '5 % Cashback auf Ihr TGS-Konto & 24/7-Betreuung durch TGS Travel'),
    'Ücretsiz sesli rehber ve 7/24 TGS Travel yerel desteği', 'TGS hesabınıza %5 nakit iade ve 7/24 TGS Travel yerel desteği')::jsonb
where content::text ~* 'audio|аудиогид|sesli rehber';

-- 2) Если старый текст баннера правили в админке («Тексты страниц») — убираем эти правки,
--    чтобы на сайте показывался новый баннер про кэшбэк.
delete from public.page_texts
where page in ('blog.html', 'tour.html') and key in ('ag_t', 'ag_d', 'btn_learn_more');

-- Проверка: должно вернуть 0 строк. Если что-то осталось — это ваши собственные тексты туров,
-- их можно поправить в админке → «Туры».
select slug from public.tours where content::text ~* 'audio|аудиогид|sesli rehber';
