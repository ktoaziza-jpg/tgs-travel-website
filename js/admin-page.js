// admin-page.js — админ-панель TGS Travel (admin.html)
(function () {
    const esc = (s) => TGS.esc(s);
    const $ = (sel, el) => (el || document).querySelector(sel);
    const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
    const root = $("#admin-root");
    let db, me;

    const STATUS = { draft: "Черновик", published: "Опубликован", hidden: "Скрыт" };
    const CATEGORY = { uzbekistan: "Туры по Узбекистану", "central-asia": "Центральная Азия", worldwide: "По всему миру" };
    const BSTATUS = { new: "Новая", confirmed: "Подтверждена", paid: "Оплачена", cancelled: "Отменена" };
    const BCLS = { new: "bg-teal-300/30", confirmed: "bg-gold/20", paid: "bg-emerald-100 text-emerald-800", cancelled: "bg-red-50 text-red-700" };

    function toast(msg, ok) {
        const t = $("#toast");
        t.className = "fixed bottom-5 left-1/2 -translate-x-1/2 z-[200] px-5 py-3 text-sm shadow-xl rounded " +
            (ok === false ? "bg-red-600 text-white" : "bg-teal-900 text-cream");
        t.textContent = msg;
        clearTimeout(toast._t);
        toast._t = setTimeout(() => t.classList.add("hidden"), 3500);
    }
    const icons = () => window.lucide && window.lucide.createIcons();
    const fmtDate = (d) => d ? new Date(d).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" }) : "—";
    const lines = (s) => String(s || "").split("\n").map((x) => x.trim()).filter(Boolean);
    const paras = (s) => String(s || "").split(/\n\s*\n/).map((x) => x.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);

    // Транслитерация для адреса страницы
    function slugify(s) {
        const map = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h" };
        return String(s || "").toLowerCase().split("").map((c) => (map[c] !== undefined ? map[c] : c)).join("")
            .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "tour";
    }

    // ═══════════════ ВХОД ═══════════════
    function renderLogin(msg) {
        $("#admin-tabs").classList.add("hidden");
        $("#admin-user").innerHTML = "";
        root.innerHTML = '<form id="login" class="card max-w-sm mx-auto mt-10 space-y-4">' +
            '<h1 class="font-serif text-2xl font-bold">Вход для администратора</h1>' +
            (msg ? '<div class="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2">' + esc(msg) + "</div>" : "") +
            '<label class="block"><span class="lbl">Email</span><input name="email" type="email" required class="fld"></label>' +
            '<label class="block"><span class="lbl">Пароль</span><input name="password" type="password" required class="fld"></label>' +
            '<button class="btn btn-main w-full justify-center">Войти</button></form>';
        $("#login").addEventListener("submit", async (e) => {
            e.preventDefault();
            const f = e.target;
            const { error } = await db.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value });
            if (error) return renderLogin("Неверный email или пароль");
            start();
        });
    }

    async function start() {
        const { data: s } = await db.auth.getSession();
        if (!s || !s.session) return renderLogin();
        const { data: p } = await db.from("profiles").select("*").eq("id", s.session.user.id).maybeSingle();
        if (!p || !p.is_admin) {
            await db.auth.signOut();
            return renderLogin("У этого аккаунта нет прав администратора.");
        }
        me = p;
        $("#admin-user").innerHTML = '<span class="text-cream/70 hidden sm:inline">' + esc(p.full_name || p.email) + "</span>" +
            '<button id="logout" class="btn btn-line !text-cream !border-cream/30 !py-1.5">Выйти</button>';
        $("#logout").addEventListener("click", async () => { await db.auth.signOut(); renderLogin(); });
        $("#admin-tabs").classList.remove("hidden");
        $$(".tab").forEach((t) => t.onclick = () => openTab(t.dataset.tab));
        refreshNewCount();
        openTab(location.hash.slice(1) || "tours");
    }

    function openTab(name) {
        $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
        history.replaceState(null, "", "#" + name);
        ({ tours: renderTours, bookings: renderBookings, clients: renderClients, gallery: renderGallery, blog: renderBlog, pages: renderPages, settings: renderSettings }[name] || renderTours)();
    }

    async function refreshNewCount() {
        const { count } = await db.from("bookings").select("id", { count: "exact", head: true }).eq("status", "new");
        const el = $("#new-count");
        el.textContent = count || "";
        el.classList.toggle("hidden", !count);
    }

    // ═══════════════ ТУРЫ ═══════════════
    async function renderTours() {
        root.innerHTML = '<div class="flex flex-wrap justify-between items-center gap-3 mb-6"><h1 class="font-serif text-3xl font-bold">Туры</h1>' +
            '<button id="new-tour" class="btn btn-gold"><i data-lucide="plus" class="w-4 h-4"></i>Новый тур</button></div><div id="tour-list" class="card overflow-x-auto">Загрузка…</div>' +
            '<p class="hint mt-4">Цену и тексты меняйте на русском — при сохранении переводятся только изменённые тексты, остальные переводы остаются прежними.</p>';
        $("#new-tour").onclick = () => renderTourEditor(null);
        icons();
        const { data, error } = await db.from("tours").select("id,slug,status,price,category,show_on_home,cover_image,content,updated_at").order("sort_order").order("created_at", { ascending: false });
        if (error) return ($("#tour-list").textContent = "Ошибка: " + error.message);
        if (!data.length) return ($("#tour-list").innerHTML = '<p class="text-sm text-teal-900/60 py-6 text-center">Пока нет туров. Нажмите «Новый тур» или отправьте /newtour Telegram-боту.</p>');
        $("#tour-list").innerHTML = '<table class="w-full text-sm"><thead class="text-xs uppercase text-teal-900/50"><tr><th></th><th>Название</th><th>Цена</th><th>Раздел</th><th>Статус</th><th></th></tr></thead><tbody>' +
            data.map((t) => {
                const title = (t.content && t.content.ru && t.content.ru.title) || t.slug;
                return '<tr><td class="w-20"><img src="' + esc(t.cover_image || "tgslogo.png") + '" class="w-16 h-12 object-cover rounded"></td>' +
                    '<td><div class="font-medium">' + esc(title) + '</div><div class="text-xs text-teal-900/50">' + esc(t.slug) + (t.show_on_home ? " · на главной" : "") + "</div></td>" +
                    "<td>" + TGS.money(t.price) + "</td><td class='text-xs'>" + esc(CATEGORY[t.category] || t.category) + "</td>" +
                    '<td><span class="text-xs px-2 py-1 rounded-full ' + (t.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-teal-900/10") + '">' + STATUS[t.status] + "</span></td>" +
                    '<td class="whitespace-nowrap text-right"><a class="btn btn-line !px-2" title="Открыть на сайте" target="_blank" href="' + TGS.tourUrl(t.slug) + '"><i data-lucide="external-link" class="w-4 h-4"></i></a> ' +
                    '<button class="btn btn-line" data-edit="' + t.id + '"><i data-lucide="pencil" class="w-4 h-4"></i>Изменить</button> ' +
                    '<button class="btn btn-red !px-2" title="Удалить" data-del="' + t.id + '" data-title="' + esc(title) + '"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td></tr>';
            }).join("") + "</tbody></table>";
        $$("[data-edit]").forEach((b) => b.onclick = async () => {
            const { data: t } = await db.from("tours").select("*").eq("id", b.dataset.edit).single();
            renderTourEditor(t);
        });
        $$("[data-del]").forEach((b) => b.onclick = async () => {
            if (!confirm("Удалить тур «" + b.dataset.title + "» навсегда? Если нужно просто убрать с сайта — откройте тур и поставьте статус «Скрыт».")) return;
            const { error } = await db.from("tours").delete().eq("id", b.dataset.del);
            if (error) return toast("Ошибка: " + error.message, false);
            toast("Тур удалён"); renderTours();
        });
        icons();
    }

    // ── Загрузка фото (сжимаем до 1800px) ──
    async function uploadImage(file, slug) {
        const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
        const scale = Math.min(1, 1800 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const blob = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.85));
        const path = "tours/" + (slug || "new") + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 7) + ".jpg";
        const { error } = await db.storage.from("tour-images").upload(path, blob, { contentType: "image/jpeg", upsert: false });
        if (error) throw error;
        return db.storage.from("tour-images").getPublicUrl(path).data.publicUrl;
    }

    function imageField(name, title, url, hint) {
        return '<div class="img-field" data-name="' + name + '"><span class="lbl">' + title + "</span>" +
            '<div class="flex gap-3 items-start"><img class="img-prev w-28 h-20 object-cover rounded bg-cream border border-teal-900/10' + (url ? "" : " opacity-30") + '" src="' + esc(url || "tgslogo.png") + '">' +
            '<div class="flex-1 space-y-2"><input type="file" accept="image/*" class="text-xs w-full">' +
            '<input type="url" class="fld img-url" placeholder="или вставьте ссылку на фото" value="' + esc(url || "") + '"></div></div>' +
            (hint ? '<div class="hint">' + hint + "</div>" : "") + "</div>";
    }

    function dayRow(d, i) {
        return '<div class="day-row border border-teal-900/10 p-3 bg-cream/40 space-y-2"><div class="flex gap-2 items-center">' +
            '<span class="text-xs font-bold text-gold whitespace-nowrap day-num">ДЕНЬ ' + (i + 1) + "</span>" +
            '<input class="fld day-title" placeholder="Например: ДЕНЬ 1: Прибытие в Ташкент" value="' + esc(d.title || "") + '">' +
            '<button type="button" class="btn btn-red !px-2 day-del"><i data-lucide="x" class="w-4 h-4"></i></button></div>' +
            '<textarea class="fld day-items" rows="4" placeholder="Каждый пункт с новой строки:\nВстреча в аэропорту\nТрансфер в отель\nНочь в Ташкенте">' + esc((d.items || []).join("\n")) + "</textarea></div>";
    }
    function faqRow(f) {
        return '<div class="faq-row border border-teal-900/10 p-3 bg-cream/40 space-y-2"><div class="flex gap-2">' +
            '<input class="fld faq-q" placeholder="Вопрос" value="' + esc(f.q || "") + '">' +
            '<button type="button" class="btn btn-red !px-2 faq-del"><i data-lucide="x" class="w-4 h-4"></i></button></div>' +
            '<textarea class="fld faq-a" rows="2" placeholder="Ответ">' + esc(f.a || "") + "</textarea></div>";
    }

    function renderTourEditor(t) {
        const isNew = !t;
        t = t || { status: "draft", category: "uzbekistan", show_on_home: false, price: "", gallery: [], route: [], content: {}, sort_order: 100 };
        const r = (t.content && t.content.ru) || {};
        const g = t.gallery || [];
        const routeNames = (t.route || []).map((s) => s.name).join(", ");
        const sec = (title, inner) => '<section class="card space-y-4"><h2 class="font-serif text-xl font-bold border-b border-teal-900/10 pb-2">' + title + "</h2>" + inner + "</section>";
        const inp = (name, title, val, ph, hint, type) => '<label class="block"><span class="lbl">' + title + '</span><input name="' + name + '" type="' + (type || "text") + '" class="fld" value="' + esc(val == null ? "" : val) + '" placeholder="' + esc(ph || "") + '">' + (hint ? '<div class="hint">' + hint + "</div>" : "") + "</label>";
        const area = (name, title, val, ph, hint, rows) => '<label class="block"><span class="lbl">' + title + '</span><textarea name="' + name + '" rows="' + (rows || 3) + '" class="fld" placeholder="' + esc(ph || "") + '">' + esc(val || "") + "</textarea>" + (hint ? '<div class="hint">' + hint + "</div>" : "") + "</label>";

        root.innerHTML =
            '<form id="tour-form" class="space-y-6 pb-24">' +
            '<div class="flex flex-wrap justify-between items-center gap-3"><div><button type="button" id="back" class="text-sm text-teal-500 hover:text-gold">← Все туры</button>' +
            '<h1 class="font-serif text-3xl font-bold">' + (isNew ? "Новый тур" : "Редактирование тура") + "</h1></div>" +
            '<div class="text-sm text-teal-900/60 max-w-md">Заполняйте на <b>русском</b>. При сохранении тур автоматически переведётся на английский, французский, немецкий и турецкий.</div></div>' +

            sec("Основное",
                '<div class="grid md:grid-cols-2 gap-4">' +
                inp("title", "Название тура *", r.title, "Путешествие на Восток") +
                inp("slug", "Адрес страницы", t.slug, "заполнится автоматически", "Латиница, будет: tgstraveluz.com/tour.html?t=<b>адрес</b>") +
                inp("route", "Города маршрута (по порядку, через запятую) *", routeNames, "Ташкент, Самарканд, Бухара", "По ним строится карта маршрута") +
                inp("cities_line", "Подпись над названием", r.cities_line, "Ташкент, Самарканд, Бухара", "Если пусто — возьмём города маршрута") +
                inp("page_heading", "Заголовок на странице тура", r.page_heading, "Если пусто — название тура", "Можно длиннее, чем в карточке") +
                inp("subtitle", "Подзаголовок под заголовком", r.subtitle, "15 дней · 13 городов · Старт и финиш в Ташкенте") +
                "</div>" +
                area("short_desc", "Короткое описание для карточки *", r.short_desc, "Прогулка по векам истории легендарных городов Узбекистана.", "1 предложение", 2) +
                '<div class="grid sm:grid-cols-2 md:grid-cols-4 gap-4">' +
                inp("price", "Цена от, $ *", t.price, "899", "", "number") +
                inp("duration_days", "Дней", t.duration_days, "7", "", "number") +
                inp("group_size", "Группа (человек)", t.group_size, "2-8") +
                inp("discount", "Скидка", t.discount, "-15%", "Пусто — карточка скидки не показывается") +
                "</div>" +
                '<div class="grid sm:grid-cols-2 md:grid-cols-4 gap-4">' +
                '<label class="block"><span class="lbl">Статус</span><select name="status" class="fld">' + Object.keys(STATUS).map((k) => '<option value="' + k + '"' + (t.status === k ? " selected" : "") + ">" + STATUS[k] + "</option>").join("") + "</select></label>" +
                '<label class="block"><span class="lbl">Раздел</span><select name="category" class="fld">' + Object.keys(CATEGORY).map((k) => '<option value="' + k + '"' + (t.category === k ? " selected" : "") + ">" + CATEGORY[k] + "</option>").join("") + "</select></label>" +
                inp("sort_order", "Порядок в списке", t.sort_order, "100", "Меньше — выше", "number") +
                '<label class="flex items-center gap-2 mt-6 text-sm"><input type="checkbox" name="show_on_home"' + (t.show_on_home ? " checked" : "") + ' class="w-4 h-4 accent-[#FFA62B]"> Показывать на главной</label>' +
                "</div>") +

            sec("Фотографии",
                '<div class="grid md:grid-cols-2 gap-6">' +
                imageField("cover_image", "Обложка (карточка тура) *", t.cover_image) +
                imageField("hero_image", "Фон шапки страницы", t.hero_image, "Если пусто — используется обложка") +
                imageField("main_image", "Большое фото под шапкой", t.main_image, "Если пусто — используется обложка") +
                imageField("gallery0", "Фото к описанию городов №1", g[0]) +
                imageField("gallery1", "Фото к описанию городов №2", g[1]) +
                "</div>") +

            sec("Блоки «Куда? / Для кого? / Почему?»",
                '<div class="grid md:grid-cols-3 gap-4">' +
                "<div class='space-y-3'>" + area("where_p", "Куда? — текст", r.where_p, "Увлекательное путешествие по культурным жемчужинам Узбекистана…", "", 4) + area("where_list", "Куда? — пункты", (r.where_list || []).join("\n"), "Современный Ташкент\nГолубые купола Самарканда\nДревняя Бухара", "Каждый с новой строки", 3) + "</div>" +
                "<div class='space-y-3'>" + area("who_p", "Для кого? — текст", r.who_p, "Группа 10-15 человек. Приглашаем активных людей, любящих приключения.", "", 4) + area("who_list", "Для кого? — пункты", (r.who_list || []).join("\n"), "Для взрослых и детей\nПары и семьи\nГиды говорят по-английски", "", 3) + "</div>" +
                "<div class='space-y-3'>" + area("why_p", "Почему? — текст", r.why_p, "Узбекистан — невероятное место…", "", 4) + area("why_list", "Почему? — пункты", (r.why_list || []).join("\n"), "Ташкентское метро\nПлощадь Регистан\nАнсамбль Пои-Калян", "", 3) + "</div>" +
                "</div>") +

            sec("Блок «Присоединяйтесь» и карточки",
                '<div class="grid md:grid-cols-2 gap-4">' + inp("join_badge", "Надзаголовок", r.join_badge, "Древняя красота") + inp("join_title", "Заголовок", r.join_title, "Присоединяйтесь к нашему туру по Узбекистану") + "</div>" +
                area("join_p", "Текст", r.join_p, "Тур приглашает открыть вечную красоту Узбекистана…", "", 3) +
                '<div class="grid md:grid-cols-2 gap-4">' +
                inp("duration_note", "Подпись под длительностью", r.duration_note, "Пусто — стандартный текст") +
                inp("price_note", "Подпись под ценой", r.price_note, "Проживание, страховка, транспорт и экскурсии включены.") +
                inp("group_note", "Подпись под группой", r.group_note, "Пусто — стандартный текст") +
                inp("discount_note", "Подпись под скидкой", r.discount_note, "Забронируйте три тура и получите скидку -15%!") +
                "</div>" +
                '<details class="border border-teal-900/10 p-3"><summary class="text-sm cursor-pointer text-teal-500">Свои заголовки карточек (необязательно)</summary><div class="grid md:grid-cols-3 gap-4 mt-4">' +
                inp("duration_label", "Длительность — слово после дней", r.duration_label, "длительность") +
                inp("price_label", "Цена — слово после цены", r.price_label, "за человека") +
                inp("group_prefix", "Группа — слово перед числом", r.group_prefix, "До") +
                inp("group_label", "Группа — слово после числа", r.group_label, "человек") +
                inp("discount_value", "4-я карточка — выделенное слово", r.discount_value, "Бесплатная", "Вместо скидки, например «Бесплатная» + «отмена»") +
                inp("discount_label", "4-я карточка — слово после", r.discount_label, "отмена") +
                "</div></details>") +

            sec("Программа по дням",
                '<div class="grid md:grid-cols-2 gap-4">' + inp("itinerary_title", "Заголовок программы", r.itinerary_title, "Если пусто — «Программа тура»") +
                inp("itinerary_hint", "Подсказка под заголовком", r.itinerary_hint, "Нажимайте на день, чтобы увидеть его на карте") + "</div>" +
                '<div id="days" class="space-y-3">' + (r.days && r.days.length ? r.days : [{}]).map(dayRow).join("") + "</div>" +
                '<button type="button" id="add-day" class="btn btn-line"><i data-lucide="plus" class="w-4 h-4"></i>Добавить день</button>' +
                '<div class="hint">Пишите название города в заголовке дня — тогда на карте будет подсвечиваться нужный город.</div>') +

            sec("Что включено в стоимость",
                '<div class="grid md:grid-cols-2 gap-4">' +
                area("included", "Включено", (r.included || []).join("\n"), "Проживание в отелях 4*\nГиды\nТрансферы", "Каждый пункт с новой строки. Пусто — блок не показывается", 5) +
                area("excluded", "Не включено", (r.excluded || []).join("\n"), "Авиабилеты\nСтраховка", "", 5) + "</div>") +

            sec("Описание городов и изюминки тура",
                area("city_texts", "Описание городов", (r.city_texts || []).join("\n\n"), "Абзацы разделяйте пустой строкой", "Показывается рядом с двумя фото. Обычно 2–4 абзаца.", 6) +
                area("highlights", "Изюминки тура", (r.highlights || []).join("\n\n"), "Абзацы разделяйте пустой строкой", "", 5)) +

            sec("Вопросы и ответы",
                '<div id="faq" class="space-y-3">' + (r.faq && r.faq.length ? r.faq : [{}]).map(faqRow).join("") + "</div>" +
                '<button type="button" id="add-faq" class="btn btn-line"><i data-lucide="plus" class="w-4 h-4"></i>Добавить вопрос</button>') +

            '<div class="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-teal-900/10 z-50"><div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3 justify-end">' +
            '<label class="flex items-center gap-2 text-sm mr-auto" title="Переводятся только изменённые тексты, остальные переводы остаются как были"><input type="checkbox" name="retranslate" checked class="w-4 h-4 accent-[#FFA62B]"> Перевести изменённые тексты на EN / FR / DE / TR</label>' +
            '<span id="save-status" class="text-sm text-teal-900/60"></span>' +
            (isNew ? "" : '<a class="btn btn-line" target="_blank" href="' + TGS.tourUrl(t.slug) + '">Посмотреть</a>') +
            '<button type="submit" class="btn btn-gold"><i data-lucide="save" class="w-4 h-4"></i>Сохранить</button></div></div>' +
            "</form>";

        const f = $("#tour-form");
        $("#back").onclick = renderTours;
        f.title.addEventListener("input", () => { if (isNew && !f.slug.dataset.touched) f.slug.value = slugify(f.title.value); });
        f.slug.addEventListener("input", () => (f.slug.dataset.touched = "1"));

        const renumber = () => $$(".day-num").forEach((el, i) => (el.textContent = "ДЕНЬ " + (i + 1)));
        $("#add-day").onclick = () => { $("#days").insertAdjacentHTML("beforeend", dayRow({}, $$(".day-row").length)); bindRows(); };
        $("#add-faq").onclick = () => { $("#faq").insertAdjacentHTML("beforeend", faqRow({})); bindRows(); };
        function bindRows() {
            $$(".day-del").forEach((b) => b.onclick = () => { b.closest(".day-row").remove(); renumber(); });
            $$(".faq-del").forEach((b) => b.onclick = () => b.closest(".faq-row").remove());
            icons();
        }
        bindRows();

        $$(".img-field").forEach((box) => {
            const prev = $(".img-prev", box), urlIn = $(".img-url", box);
            $('input[type="file"]', box).addEventListener("change", async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                prev.classList.add("opacity-30");
                try {
                    const url = await uploadImage(file, f.slug.value || slugify(f.title.value));
                    urlIn.value = url; prev.src = url; prev.classList.remove("opacity-30");
                    toast("Фото загружено");
                } catch (err) { toast("Не удалось загрузить фото: " + (err.message || err), false); }
            });
            urlIn.addEventListener("change", () => { prev.src = urlIn.value || "tgslogo.png"; prev.classList.toggle("opacity-30", !urlIn.value); });
        });

        f.addEventListener("submit", async (e) => {
            e.preventDefault();
            const st = $("#save-status");
            const btn = f.querySelector('button[type="submit"]');
            const img = (n) => $('.img-field[data-name="' + n + '"] .img-url').value.trim();
            const routeIn = f.route.value.split(",").map((s) => s.trim()).filter(Boolean);

            if (!f.title.value.trim()) return toast("Укажите название тура", false);
            if (!f.price.value) return toast("Укажите цену", false);
            if (!img("cover_image")) return toast("Добавьте обложку тура", false);
            if (!routeIn.length) return toast("Укажите города маршрута", false);

            const ru = {
                title: f.title.value.trim(),
                cities_line: f.cities_line.value.trim() || routeIn.join(", "),
                short_desc: f.short_desc.value.trim(),
                where_p: f.where_p.value.trim(), where_list: lines(f.where_list.value),
                who_p: f.who_p.value.trim(), who_list: lines(f.who_list.value),
                why_p: f.why_p.value.trim(), why_list: lines(f.why_list.value),
                join_badge: f.join_badge.value.trim(), join_title: f.join_title.value.trim(), join_p: f.join_p.value.trim(),
                duration_note: f.duration_note.value.trim(), price_note: f.price_note.value.trim(),
                group_note: f.group_note.value.trim(), discount_note: f.discount_note.value.trim(),
                page_heading: f.page_heading.value.trim(), subtitle: f.subtitle.value.trim(),
                duration_label: f.duration_label.value.trim(), price_label: f.price_label.value.trim(),
                group_prefix: f.group_prefix.value.trim(), group_label: f.group_label.value.trim(),
                discount_value: f.discount_value.value.trim(), discount_label: f.discount_label.value.trim(),
                itinerary_title: f.itinerary_title.value.trim(), itinerary_hint: f.itinerary_hint.value.trim(),
                included: lines(f.included.value), excluded: lines(f.excluded.value),
                days: $$(".day-row").map((row) => ({ title: $(".day-title", row).value.trim(), items: lines($(".day-items", row).value) })).filter((d) => d.title || d.items.length),
                city_texts: paras(f.city_texts.value),
                highlights: paras(f.highlights.value),
                faq: $$(".faq-row").map((row) => ({ q: $(".faq-q", row).value.trim(), a: $(".faq-a", row).value.trim() })).filter((x) => x.q && x.a)
            };

            btn.disabled = true;
            try {
                // Координаты городов (берём старые, если город не менялся)
                st.textContent = "Ищу города на карте…";
                const old = {};
                (t.route || []).forEach((s) => (old[s.name.toLowerCase()] = s));
                const route = [];
                for (const name of routeIn) {
                    let stop = old[name.toLowerCase()];
                    if (!stop) {
                        stop = await TGSTranslate.geocode(name);
                        await new Promise((r) => setTimeout(r, 1100)); // правило Nominatim: 1 запрос в секунду
                    }
                    if (stop) route.push(stop); else toast("Город «" + name + "» не найден на карте — он не будет отмечен", false);
                }

                // Переводы
                let content = Object.assign({}, t.content || {}, { ru });
                if (f.retranslate.checked || isNew) {
                    const names = { en: "английский", fr: "французский", de: "немецкий", tr: "турецкий" };
                    // переводим только изменённые тексты, остальное берём из прежних переводов
                    const tr = await TGSTranslate.translateContent(ru, (l) => (st.textContent = "Перевожу на " + names[l] + "…"), isNew ? null : t.content);
                    delete tr._translated;
                    content = Object.assign({ ru }, tr);
                }

                st.textContent = "Сохраняю…";
                const row = {
                    slug: slugify(f.slug.value || f.title.value),
                    status: f.status.value, category: f.category.value, show_on_home: f.show_on_home.checked,
                    sort_order: parseInt(f.sort_order.value, 10) || 100,
                    price: Number(f.price.value), duration_days: parseInt(f.duration_days.value, 10) || null,
                    group_size: f.group_size.value.trim() || null, discount: f.discount.value.trim() || null,
                    cover_image: img("cover_image"), main_image: img("main_image") || null, hero_image: img("hero_image") || null,
                    gallery: [img("gallery0"), img("gallery1")].filter(Boolean),
                    route, content
                };
                const q = isNew ? db.from("tours").insert(row).select().single() : db.from("tours").update(row).eq("id", t.id).select().single();
                const { data, error } = await q;
                if (error) throw new Error(error.code === "23505" ? "Такой адрес страницы уже занят — измените поле «Адрес страницы»" : error.message);
                toast(row.status === "published" ? "Тур сохранён и опубликован на сайте" : "Тур сохранён");
                renderTourEditor(data);
            } catch (err) {
                console.error(err);
                toast("Ошибка: " + (err.message || err), false);
                st.textContent = "";
                btn.disabled = false;
            }
        });
        icons();
        window.scrollTo(0, 0);
    }

    // ═══════════════ ЗАЯВКИ ═══════════════
    async function renderBookings(filter) {
        filter = filter || "active";
        root.innerHTML = '<div class="flex flex-wrap justify-between items-center gap-3 mb-6"><h1 class="font-serif text-3xl font-bold">Заявки</h1>' +
            '<select id="bfilter" class="fld !w-auto"><option value="active">Новые и подтверждённые</option><option value="new">Новые</option><option value="paid">Оплаченные</option><option value="cancelled">Отменённые</option><option value="all">Все</option></select></div>' +
            '<div id="blist" class="card overflow-x-auto">Загрузка…</div>' +
            '<p class="hint mt-4">Когда ставите статус «Оплачена», клиенту автоматически начисляется ' + TGS.cashbackPercent() + '% кэшбэка с оплаченной суммы. При «Отменена» списанные бонусы возвращаются клиенту, а начисленный кэшбэк забирается.</p>';
        $("#bfilter").value = filter;
        $("#bfilter").onchange = (e) => renderBookings(e.target.value);
        let q = db.from("bookings").select("*").order("created_at", { ascending: false }).limit(300);
        if (filter === "active") q = q.in("status", ["new", "confirmed"]);
        else if (filter !== "all") q = q.eq("status", filter);
        const { data, error } = await q;
        if (error) return ($("#blist").textContent = "Ошибка: " + error.message);
        if (!data.length) return ($("#blist").innerHTML = '<p class="text-sm text-teal-900/60 py-6 text-center">Заявок нет.</p>');
        const ids = [...new Set(data.map((b) => b.user_id).filter(Boolean))];
        const { data: profs } = await db.from("profiles").select("id,full_name,phone,telegram,email").in("id", ids);
        const P = {}; (profs || []).forEach((p) => (P[p.id] = p));
        $("#blist").innerHTML = '<table class="w-full text-sm"><thead class="text-xs uppercase text-teal-900/50"><tr><th>Дата</th><th>Клиент</th><th>Тур</th><th>Чел.</th><th>К оплате</th><th>Статус</th></tr></thead><tbody>' +
            data.map((b) => {
                const p = P[b.user_id] || {};
                const tg = p.telegram ? '<a class="text-teal-500" target="_blank" href="https://t.me/' + esc(p.telegram.replace(/^@/, "")) + '">' + esc(p.telegram) + "</a>" : "";
                return "<tr><td class='text-xs whitespace-nowrap'>" + fmtDate(b.created_at) + "</td>" +
                    '<td><div class="font-medium">' + esc(p.full_name || "—") + '</div><div class="text-xs text-teal-900/60">' + [esc(p.phone || ""), tg, esc(p.email || "")].filter(Boolean).join(" · ") + "</div></td>" +
                    '<td><div>' + esc(b.tour_title || "—") + '</div><div class="text-xs text-teal-900/60">Начало: ' + fmtDate(b.travel_date) + (b.comment ? " · «" + esc(b.comment) + "»" : "") + "</div></td>" +
                    "<td>" + b.people + "</td>" +
                    '<td class="whitespace-nowrap"><b>' + TGS.money(b.total_price - b.bonus_used) + "</b>" + (b.bonus_used > 0 ? '<div class="text-xs text-teal-900/50">' + TGS.money(b.total_price) + " − " + TGS.money(b.bonus_used) + " бонусами</div>" : "") +
                    (b.cashback_amount > 0 ? '<div class="text-xs text-emerald-700">кэшбэк +' + TGS.money(b.cashback_amount) + "</div>" : "") + "</td>" +
                    '<td><select class="fld !w-auto !py-1 text-xs ' + BCLS[b.status] + '" data-bid="' + b.id + '" data-old="' + b.status + '">' +
                    Object.keys(BSTATUS).map((k) => '<option value="' + k + '"' + (k === b.status ? " selected" : "") + ">" + BSTATUS[k] + "</option>").join("") + "</select></td></tr>";
            }).join("") + "</tbody></table>";
        $$("[data-bid]").forEach((sel) => sel.onchange = async () => {
            const msg = sel.value === "paid" ? "Отметить заявку как оплаченную? Клиенту начислится кэшбэк." :
                sel.value === "cancelled" ? "Отменить заявку? Бонусы клиенту вернутся." : null;
            if (msg && !confirm(msg)) { sel.value = sel.dataset.old; return; }
            const { error } = await db.from("bookings").update({ status: sel.value }).eq("id", sel.dataset.bid);
            if (error) { toast("Ошибка: " + error.message, false); sel.value = sel.dataset.old; return; }
            toast("Статус обновлён"); refreshNewCount(); renderBookings(filter);
        });
    }

    // ═══════════════ КЛИЕНТЫ ═══════════════
    async function renderClients() {
        root.innerHTML = '<div class="flex flex-wrap justify-between items-center gap-3 mb-6"><h1 class="font-serif text-3xl font-bold">Клиенты</h1>' +
            '<input id="csearch" class="fld !w-72" placeholder="Поиск: имя, телефон, email, telegram"></div><div id="clist" class="card overflow-x-auto">Загрузка…</div>';
        const [{ data: profs, error }, { data: bks }] = await Promise.all([
            db.from("profiles").select("*").order("created_at", { ascending: false }),
            db.from("bookings").select("user_id,status,total_price,bonus_used")
        ]);
        if (error) return ($("#clist").textContent = "Ошибка: " + error.message);
        const stats = {};
        (bks || []).forEach((b) => {
            const s = (stats[b.user_id] = stats[b.user_id] || { n: 0, paid: 0, sum: 0 });
            s.n++; if (b.status === "paid") { s.paid++; s.sum += b.total_price - b.bonus_used; }
        });
        function draw(term) {
            term = (term || "").toLowerCase();
            const list = profs.filter((p) => !term || [p.full_name, p.phone, p.email, p.telegram].join(" ").toLowerCase().includes(term));
            $("#clist").innerHTML = '<div class="text-xs text-teal-900/50 mb-2">Всего клиентов: ' + profs.length + "</div>" +
                '<table class="w-full text-sm"><thead class="text-xs uppercase text-teal-900/50"><tr><th>Клиент</th><th>Контакты</th><th>Регистрация</th><th>Заявок / оплачено</th><th>Потратил</th><th>Бонусы</th><th></th></tr></thead><tbody>' +
                list.map((p) => {
                    const s = stats[p.id] || { n: 0, paid: 0, sum: 0 };
                    return '<tr><td class="font-medium">' + esc(p.full_name || "—") + (p.is_super_admin ? ' <span class="text-xs text-gold font-bold" title="Доступ нельзя снять из админки">★ супер-админ</span>' : p.is_admin ? ' <span class="text-xs text-gold">админ</span>' : "") + "</td>" +
                        '<td class="text-xs">' + [esc(p.phone || ""), p.telegram ? '<a class="text-teal-500" target="_blank" href="https://t.me/' + esc(p.telegram.replace(/^@/, "")) + '">' + esc(p.telegram) + "</a>" : "", esc(p.email || "")].filter(Boolean).join("<br>") + "</td>" +
                        '<td class="text-xs">' + fmtDate(p.created_at) + "</td><td>" + s.n + " / " + s.paid + "</td><td>" + TGS.money(s.sum) + "</td>" +
                        '<td class="font-bold text-gold">' + TGS.money(p.bonus_balance) + "</td>" +
                        '<td class="whitespace-nowrap"><button class="btn btn-line !py-1 text-xs" data-bonus="' + p.id + '" data-name="' + esc(p.full_name || p.email) + '">± бонусы</button> ' +
                        (p.id === me.id || p.is_super_admin ? "" : '<button class="btn btn-line !py-1 text-xs' + (p.is_admin ? " !text-red-700 !border-red-200" : "") + '" data-admin="' + p.id + '" data-on="' + (p.is_admin ? "0" : "1") + '" data-name="' + esc(p.full_name || p.email) + '">' + (p.is_admin ? "Снять админа" : "Сделать админом") + "</button>") +
                        "</td></tr>";
                }).join("") + "</tbody></table>";
            $$("[data-bonus]").forEach((b) => b.onclick = async () => {
                const v = prompt("Сколько бонусов ($) начислить клиенту «" + b.dataset.name + "»?\nЧтобы списать — введите с минусом, например -20");
                if (!v) return;
                const amount = Number(String(v).replace(",", "."));
                if (!isFinite(amount) || !amount) return toast("Введите число", false);
                const note = prompt("Комментарий (клиент увидит его в истории):", amount > 0 ? "Подарок от TGS Travel" : "Корректировка") || "";
                const { error } = await db.rpc("admin_adjust_bonus", { p_user: b.dataset.bonus, p_amount: amount, p_note: note });
                if (error) return toast("Ошибка: " + error.message, false);
                toast("Баланс обновлён"); renderClients();
            });
            $$("[data-admin]").forEach((b) => b.onclick = async () => {
                const on = b.dataset.on === "1";
                const q = on
                    ? "Дать «" + b.dataset.name + "» доступ к админ-панели?\n\nАдминистратор видит всех клиентов и заявки, может менять туры, тексты, блог, настройки бота и назначать других админов."
                    : "Забрать у «" + b.dataset.name + "» доступ к админ-панели?";
                if (!confirm(q)) return;
                const { error } = await db.rpc("admin_set_admin", { p_user: b.dataset.admin, p_value: on });
                if (error) {
                    const m = /admin_set_admin/.test(error.message) || error.code === "PGRST202"
                        ? "Сначала выполните в Supabase файл supabase/08_admin_roles.sql"
                        : /protected_super_admin/.test(error.message) ? "У супер-админа нельзя забрать доступ" : error.message;
                    return toast("Ошибка: " + m, false);
                }
                toast(on ? "Теперь это администратор" : "Права администратора сняты"); renderClients();
            });
        }
        draw();
        $("#csearch").oninput = (e) => draw(e.target.value);
    }

    // ═══════════════ ГАЛЕРЕЯ ═══════════════
    const GCAT = { excursion: "Экскурсии", exhibition: "Выставки", event: "События", team: "Наша команда", other: "Другое" };
    const catOptions = (sel) => Object.keys(GCAT).map((k) => '<option value="' + k + '"' + (k === sel ? " selected" : "") + ">" + GCAT[k] + "</option>").join("");

    async function translateCaption(ru) {
        const caption = { ru };
        if (!ru) return {};
        for (const l of TGSTranslate.TARGETS) {
            try { caption[l] = (await TGSTranslate.translateList([ru], "ru", l))[0] || ru; } catch (e) { caption[l] = ru; }
        }
        return caption;
    }

    async function renderGallery() {
        const yearNow = new Date().getFullYear();
        root.innerHTML = '<div class="flex flex-wrap justify-between items-end gap-3 mb-6"><div><h1 class="font-serif text-3xl font-bold">Галерея «Сквозь годы»</h1>' +
            '<p class="text-sm text-teal-900/60">Фото показываются на странице <a class="text-teal-500" target="_blank" href="about.html#gallery">About Us</a>, с фильтром по годам. Пока фото нет — раздел на сайте скрыт.</p></div></div>' +
            '<form id="g-upload" class="card grid md:grid-cols-5 gap-4 items-end mb-8">' +
            '<label class="block md:col-span-2"><span class="lbl">Фотографии (можно выбрать сразу несколько)</span><input type="file" name="files" accept="image/*" multiple required class="text-sm w-full"></label>' +
            '<label class="block"><span class="lbl">Год</span><input name="year" type="number" min="2000" max="2100" value="' + yearNow + '" class="fld"></label>' +
            '<label class="block"><span class="lbl">Категория</span><select name="category" class="fld">' + catOptions("excursion") + "</select></label>" +
            '<label class="block md:col-span-4"><span class="lbl">Подпись (на русском, переведётся автоматически)</span><input name="caption" class="fld" placeholder="Например: Экскурсия в Хиву с группой из Франции"></label>' +
            '<button class="btn btn-gold justify-center"><i data-lucide="upload" class="w-4 h-4"></i>Загрузить</button>' +
            '<div id="g-status" class="md:col-span-5 text-sm text-teal-900/60"></div></form>' +
            '<div id="g-list">Загрузка…</div>';
        icons();
        $("#g-upload").addEventListener("submit", async (e) => {
            e.preventDefault();
            const f = e.target, files = Array.from(f.files.files), st = $("#g-status"), btn = f.querySelector("button");
            if (!files.length) return;
            btn.disabled = true;
            try {
                st.textContent = "Перевожу подпись…";
                const caption = await translateCaption(f.caption.value.trim());
                const rows = [];
                for (let i = 0; i < files.length; i++) {
                    st.textContent = "Загружаю фото " + (i + 1) + " из " + files.length + "…";
                    rows.push({ image_url: await uploadImage(files[i], "gallery"), year: parseInt(f.year.value, 10) || null, category: f.category.value, caption });
                }
                const { error } = await db.from("gallery").insert(rows);
                if (error) throw error;
                toast("Добавлено фото: " + rows.length);
                renderGallery();
            } catch (err) { toast("Ошибка: " + (err.message || err), false); btn.disabled = false; st.textContent = ""; }
        });

        const { data, error } = await db.from("gallery").select("*").order("year", { ascending: false, nullsFirst: false }).order("sort_order").order("created_at", { ascending: false });
        if (error) return ($("#g-list").textContent = "Ошибка: " + error.message);
        if (!data.length) return ($("#g-list").innerHTML = '<p class="card text-sm text-teal-900/60 text-center">Фото пока нет.</p>');
        const byYear = {};
        data.forEach((p) => (byYear[p.year || "Без года"] = byYear[p.year || "Без года"] || []).push(p));
        $("#g-list").innerHTML = Object.keys(byYear).sort((a, b) => (parseInt(b, 10) || 0) - (parseInt(a, 10) || 0)).map((y) =>
            '<h2 class="font-serif text-2xl font-bold mt-6 mb-3">' + esc(y) + ' <span class="text-sm font-sans font-normal text-teal-900/50">' + byYear[y].length + " фото</span></h2>" +
            '<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">' + byYear[y].map((p) =>
                '<div class="card !p-3 space-y-2" data-gid="' + p.id + '"><img src="' + esc(p.image_url) + '" class="w-full h-40 object-cover rounded" loading="lazy">' +
                '<div class="grid grid-cols-2 gap-2"><input type="number" class="fld g-year" value="' + esc(p.year || "") + '" placeholder="Год"><select class="fld g-cat">' + catOptions(p.category) + "</select></div>" +
                '<input class="fld g-cap" value="' + esc((p.caption && p.caption.ru) || "") + '" placeholder="Подпись">' +
                '<div class="flex gap-2"><button class="btn btn-line flex-1 justify-center g-save">Сохранить</button><button class="btn btn-red !px-2 g-del" title="Удалить"><i data-lucide="trash-2" class="w-4 h-4"></i></button></div></div>'
            ).join("") + "</div>").join("");
        $$("[data-gid]").forEach((card) => {
            const id = card.dataset.gid, p = data.find((x) => x.id === id);
            $(".g-save", card).onclick = async () => {
                const ru = $(".g-cap", card).value.trim();
                const caption = ru === ((p.caption && p.caption.ru) || "") ? p.caption : await translateCaption(ru);
                const { error } = await db.from("gallery").update({ year: parseInt($(".g-year", card).value, 10) || null, category: $(".g-cat", card).value, caption }).eq("id", id);
                if (error) return toast("Ошибка: " + error.message, false);
                toast("Сохранено"); renderGallery();
            };
            $(".g-del", card).onclick = async () => {
                if (!confirm("Удалить это фото из галереи?")) return;
                const { error } = await db.from("gallery").delete().eq("id", id);
                if (error) return toast("Ошибка: " + error.message, false);
                toast("Удалено"); card.remove();
            };
        });
        icons();
    }

    // ═══════════════ БЛОГ ═══════════════
    // Текст статьи → «скелет» строк (## , - , ![]()) + тексты для перевода
    function splitBody(body) {
        const skel = [], texts = [];
        String(body || "").replace(/\r/g, "").split("\n").forEach((line) => {
            const l = line.trim();
            let m;
            if (!l) skel.push({ pre: "", post: "", t: false });
            else if ((m = l.match(/^!\[(.*?)\](\(.+\))$/))) { skel.push({ pre: "![", post: "]" + m[2], t: !!m[1] }); if (m[1]) texts.push(m[1]); }
            else if ((m = l.match(/^(##\s+|[-•]\s+)(.*)$/))) { skel.push({ pre: m[1], post: "", t: true }); texts.push(m[2]); }
            else { skel.push({ pre: "", post: "", t: true }); texts.push(l); }
        });
        return { skel, texts };
    }
    function joinBody(skel, texts) {
        let k = 0;
        return skel.map((s) => s.pre + (s.t ? texts[k++] || "" : "") + s.post).join("\n");
    }
    const forTr = (c) => ({ title: (c && c.title) || "", excerpt: (c && c.excerpt) || "", lines: splitBody(c && c.body).texts });

    async function renderBlog() {
        root.innerHTML = '<div class="flex flex-wrap justify-between items-center gap-3 mb-6"><div><h1 class="font-serif text-3xl font-bold">Блог</h1>' +
            '<p class="text-sm text-teal-900/60">Статьи на странице <a class="text-teal-500" target="_blank" href="blog.html">blog.html</a>. Пишите на русском — остальные языки переводятся автоматически.</p></div>' +
            '<button id="new-post" class="btn btn-gold"><i data-lucide="plus" class="w-4 h-4"></i>Новая статья</button></div><div id="post-list" class="card overflow-x-auto">Загрузка…</div>';
        $("#new-post").onclick = () => renderPostEditor(null);
        icons();
        const { data, error } = await db.from("posts").select("id,slug,status,cover_image,content,published_at").order("published_at", { ascending: false });
        if (error) return ($("#post-list").innerHTML = "Ошибка: " + esc(error.message) + '<div class="hint">Если таблицы нет — выполните supabase/07_blog.sql в Supabase → SQL Editor.</div>');
        if (!data.length) return ($("#post-list").innerHTML = '<p class="text-sm text-teal-900/60 py-6 text-center">Статей пока нет. Нажмите «Новая статья».</p>');
        $("#post-list").innerHTML = '<table class="w-full text-sm"><thead class="text-xs uppercase text-teal-900/50"><tr><th></th><th>Заголовок</th><th>Дата</th><th>Статус</th><th></th></tr></thead><tbody>' +
            data.map((p) => {
                const title = (p.content && p.content.ru && p.content.ru.title) || p.slug;
                return '<tr><td class="w-20"><img src="' + esc(p.cover_image || "tgslogo.png") + '" class="w-16 h-12 object-cover rounded"></td>' +
                    '<td><div class="font-medium">' + esc(title) + '</div><div class="text-xs text-teal-900/50">' + esc(p.slug) + "</div></td><td>" + fmtDate(p.published_at) + "</td>" +
                    '<td><span class="text-xs px-2 py-1 rounded-full ' + (p.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-teal-900/10") + '">' + (p.status === "published" ? "Опубликована" : "Черновик") + "</span></td>" +
                    '<td class="whitespace-nowrap text-right"><a class="btn btn-line !px-2" target="_blank" title="Открыть на сайте" href="blog.html?p=' + encodeURIComponent(p.slug) + '"><i data-lucide="external-link" class="w-4 h-4"></i></a> ' +
                    '<button class="btn btn-line" data-pedit="' + p.id + '"><i data-lucide="pencil" class="w-4 h-4"></i>Изменить</button> ' +
                    '<button class="btn btn-red !px-2" title="Удалить" data-pdel="' + p.id + '" data-title="' + esc(title) + '"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td></tr>';
            }).join("") + "</tbody></table>";
        $$("[data-pedit]").forEach((b) => b.onclick = async () => {
            const { data: p } = await db.from("posts").select("*").eq("id", b.dataset.pedit).single();
            renderPostEditor(p);
        });
        $$("[data-pdel]").forEach((b) => b.onclick = async () => {
            if (!confirm("Удалить статью «" + b.dataset.title + "» навсегда? Чтобы просто скрыть её с сайта — поставьте статус «Черновик».")) return;
            const { error } = await db.from("posts").delete().eq("id", b.dataset.pdel);
            if (error) return toast("Ошибка: " + error.message, false);
            toast("Статья удалена"); renderBlog();
        });
        icons();
    }

    function renderPostEditor(p) {
        const isNew = !p;
        p = p || { status: "draft", content: {}, published_at: new Date().toISOString() };
        const r = (p.content && p.content.ru) || {};
        root.innerHTML =
            '<form id="post-form" class="space-y-6 pb-24 max-w-4xl">' +
            '<div><button type="button" id="back" class="text-sm text-teal-500 hover:text-gold">← Все статьи</button>' +
            '<h1 class="font-serif text-3xl font-bold">' + (isNew ? "Новая статья" : "Редактирование статьи") + "</h1></div>" +
            '<section class="card space-y-4">' +
            '<label class="block"><span class="lbl">Заголовок</span><input name="title" class="fld text-lg" value="' + esc(r.title || "") + '" placeholder="Например: 10 блюд, которые нужно попробовать в Узбекистане"></label>' +
            '<label class="block"><span class="lbl">Краткое описание (2–3 предложения)</span><textarea name="excerpt" rows="3" class="fld" placeholder="Показывается в списке статей, в Google и при отправке ссылки в мессенджеры">' + esc(r.excerpt || "") + "</textarea></label>" +
            imageField("cover_image", "Обложка", p.cover_image, "Горизонтальное фото, лучше 1600×900") +
            "</section>" +
            '<section class="card space-y-3"><div class="flex flex-wrap justify-between items-end gap-3"><span class="lbl !mb-0">Текст статьи</span>' +
            '<label class="btn btn-line cursor-pointer"><i data-lucide="image-plus" class="w-4 h-4"></i>Вставить фото в текст<input type="file" accept="image/*" id="body-img" class="hidden"></label></div>' +
            '<textarea name="body" rows="22" class="fld leading-relaxed" placeholder="Абзацы разделяйте пустой строкой.">' + esc(r.body || "") + "</textarea>" +
            '<div class="hint bg-cream/60 p-3 rounded leading-6">Как оформлять: <b>абзацы</b> — через пустую строку · <b>## Подзаголовок</b> — строка начинается с двух решёток · <b>- пункт списка</b> — строка начинается с дефиса · фото — кнопка «Вставить фото в текст» (подпись можно написать внутри квадратных скобок).</div></section>' +
            '<section class="card grid md:grid-cols-3 gap-4">' +
            '<label class="block"><span class="lbl">Статус</span><select name="status" class="fld"><option value="draft"' + (p.status !== "published" ? " selected" : "") + '>Черновик (не видна на сайте)</option><option value="published"' + (p.status === "published" ? " selected" : "") + ">Опубликована</option></select></label>" +
            '<label class="block"><span class="lbl">Дата публикации</span><input name="date" type="date" class="fld" value="' + esc(String(p.published_at || "").slice(0, 10)) + '"></label>' +
            '<label class="block"><span class="lbl">Адрес страницы</span><input name="slug" class="fld" value="' + esc(p.slug || "") + '" placeholder="заполнится сам"><div class="hint">blog.html?p=<b>адрес</b></div></label>' +
            (isNew ? "" : '<label class="md:col-span-3 flex items-center gap-2 text-sm"><input type="checkbox" name="retranslate" checked> Перевести изменённые тексты на EN/FR/DE/TR (неизменённые переводы останутся прежними)</label>') +
            "</section>" +
            '<div class="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-teal-900/10 z-50"><div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3 justify-end">' +
            '<span id="save-status" class="text-sm text-teal-900/60 mr-auto"></span><button type="button" id="cancel" class="btn btn-line">Отмена</button>' +
            '<button type="submit" class="btn btn-gold"><i data-lucide="save" class="w-4 h-4"></i>Сохранить</button></div></div></form>';
        icons();
        const f = $("#post-form");
        $("#back").onclick = $("#cancel").onclick = () => renderBlog();
        if (isNew) f.title.addEventListener("input", () => { f.slug.value = slugify(f.title.value); });

        $$(".img-field").forEach((box) => {
            const prev = $(".img-prev", box), urlIn = $(".img-url", box);
            $('input[type="file"]', box).addEventListener("change", async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                prev.classList.add("opacity-30");
                try {
                    const url = await uploadImage(file, "blog");
                    urlIn.value = url; prev.src = url; prev.classList.remove("opacity-30");
                    toast("Фото загружено");
                } catch (err) { toast("Не удалось загрузить фото: " + (err.message || err), false); }
            });
            urlIn.addEventListener("change", () => { prev.src = urlIn.value || "tgslogo.png"; prev.classList.toggle("opacity-30", !urlIn.value); });
        });

        $("#body-img").addEventListener("change", async (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const ta = f.body, st = $("#save-status");
            st.textContent = "Загружаю фото…";
            try {
                const url = await uploadImage(file, "blog");
                const pos = ta.selectionStart || ta.value.length;
                const ins = "\n\n![](" + url + ")\n\n";
                ta.value = (ta.value.slice(0, pos).replace(/\s+$/, "") + ins + ta.value.slice(pos).replace(/^\s+/, "")).replace(/^\s+/, "");
                toast("Фото вставлено в текст");
            } catch (err) { toast("Не удалось загрузить фото: " + (err.message || err), false); }
            st.textContent = ""; e.target.value = "";
        });

        f.addEventListener("submit", async (e) => {
            e.preventDefault();
            const st = $("#save-status"), btn = f.querySelector('button[type="submit"]');
            if (!f.title.value.trim()) return toast("Укажите заголовок", false);
            const ru = { title: f.title.value.trim(), excerpt: f.excerpt.value.trim(), body: f.body.value.replace(/\r/g, "").trim() };
            btn.disabled = true;
            try {
                let content = Object.assign({}, p.content || {}, { ru });
                if (isNew || f.retranslate.checked) {
                    const prev = {};
                    if (!isNew) Object.keys(p.content || {}).forEach((l) => { prev[l] = forTr(p.content[l]); });
                    const tr = await TGSTranslate.translateContent(forTr(ru), (l) => (st.textContent = "Перевожу (" + l.toUpperCase() + ")…"), isNew ? null : prev);
                    const skel = splitBody(ru.body).skel;
                    TGSTranslate.TARGETS.forEach((l) => { content[l] = { title: tr[l].title, excerpt: tr[l].excerpt, body: joinBody(skel, tr[l].lines || []) }; });
                }
                st.textContent = "Сохраняю…";
                const row = {
                    slug: (f.slug.value.trim() || slugify(ru.title)).toLowerCase(),
                    status: f.status.value,
                    cover_image: $('.img-field[data-name="cover_image"] .img-url').value.trim() || null,
                    content,
                    published_at: f.date.value ? new Date(f.date.value + "T09:00:00").toISOString() : new Date().toISOString(),
                    updated_at: new Date().toISOString()
                };
                const q = isNew ? db.from("posts").insert(row) : db.from("posts").update(row).eq("id", p.id);
                const { error } = await q;
                if (error) throw error;
                toast(row.status === "published" ? "Статья опубликована" : "Черновик сохранён");
                renderBlog();
            } catch (err) {
                toast("Ошибка: " + (err.message || err) + (String(err.message || "").includes("duplicate") ? " — такой адрес уже есть, измените его" : ""), false);
                btn.disabled = false; st.textContent = "";
            }
        });
    }

    // ═══════════════ ТЕКСТЫ СТРАНИЦ ═══════════════
    const PAGES = { "about.html": "About Us (О компании)", "uzbekistan.html": "About Uzbekistan (Об Узбекистане)", "index.html": "Главная", "custom-tours.html": "Индивидуальные туры", "flights-transfers.html": "Авиабилеты и трансферы", "hotels.html": "Бронирование отелей", "visa-support.html": "Визовая поддержка", "privacy.html": "Политика конфиденциальности" };
    const LANG_NAMES = { ru: "Русский — с автопереводом на остальные", en: "English — только английский", fr: "Français — только французский", de: "Deutsch — только немецкий", tr: "Türkçe — только турецкий" };

    // Исходные тексты страницы (из её кода) + порядок и разделы
    async function readPageSource(page) {
        const html = await (await fetch(page + "?_=" + Date.now())).text();
        const m = html.match(/window\.PAGE_TRANSLATIONS\s*=\s*(\{[\s\S]*?\n\s*\});/);
        const pt = m ? Function('"use strict";return (' + m[1] + ")")() : {};
        const doc = new DOMParser().parseFromString(html, "text/html");
        const groups = [], seen = new Set();
        let current = null;
        const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_COMMENT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.nodeType === 8) {
                const t = node.textContent.trim();
                if (t && t === t.toUpperCase() && t.length < 60) { current = { title: t, keys: [] }; groups.push(current); }
                continue;
            }
            for (const attr of ["data-i18n", "data-i18n-html"]) {
                const k = node.getAttribute(attr);
                if (k && !seen.has(k) && pt.en && pt.en[k] !== undefined) {
                    seen.add(k);
                    if (!current) { current = { title: "", keys: [] }; groups.push(current); }
                    current.keys.push({ key: k, html: attr === "data-i18n-html" });
                }
            }
        }
        return { pt, groups: groups.filter((g) => g.keys.length) };
    }

    async function renderPages(page, lang) {
        page = page || "about.html"; lang = lang || "ru";
        root.innerHTML = '<div class="flex flex-wrap justify-between items-end gap-3 mb-6"><div><h1 class="font-serif text-3xl font-bold">Тексты страниц</h1>' +
            '<p class="text-sm text-teal-900/60 max-w-2xl">Измените текст и нажмите «Сохранить». Правки появятся на сайте сразу. Кнопка ↺ возвращает исходный текст.</p></div>' +
            '<div class="flex flex-wrap gap-2"><select id="p-page" class="fld !w-auto">' + Object.keys(PAGES).map((p) => '<option value="' + p + '"' + (p === page ? " selected" : "") + ">" + PAGES[p] + "</option>").join("") + "</select>" +
            '<select id="p-lang" class="fld !w-auto">' + Object.keys(LANG_NAMES).map((l) => '<option value="' + l + '"' + (l === lang ? " selected" : "") + ">" + LANG_NAMES[l] + "</option>").join("") + "</select></div></div>" +
            '<div id="p-body" class="space-y-6 pb-24">Загрузка…</div>' +
            '<div class="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-teal-900/10 z-50"><div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3 justify-end">' +
            '<span id="p-status" class="text-sm text-teal-900/60 mr-auto"></span><a class="btn btn-line" target="_blank" href="' + page + "?lang=" + lang + '">Открыть страницу</a>' +
            '<button id="p-save" class="btn btn-gold"><i data-lucide="save" class="w-4 h-4"></i>Сохранить</button></div></div>';
        $("#p-page").onchange = () => renderPages($("#p-page").value, $("#p-lang").value);
        $("#p-lang").onchange = () => renderPages($("#p-page").value, $("#p-lang").value);
        icons();

        const [{ pt, groups }, { data: overrides }] = await Promise.all([
            readPageSource(page),
            db.from("page_texts").select("key,lang,value").eq("page", page)
        ]);
        const ov = {};
        (overrides || []).forEach((o) => ((ov[o.key] = ov[o.key] || {})[o.lang] = o.value));
        const orig = (k, l) => (pt[l] && pt[l][k] !== undefined ? pt[l][k] : (pt.en || {})[k]) || "";
        const cur = (k, l) => (ov[k] && ov[k][l] !== undefined ? ov[k][l] : orig(k, l));

        $("#p-body").innerHTML = groups.map((g) =>
            '<section class="card space-y-4"><h2 class="font-serif text-lg font-bold border-b border-teal-900/10 pb-2">' + esc(g.title || "Раздел") + "</h2>" +
            g.keys.map(({ key, html }) => {
                const v = cur(key, lang), long = v.length > 70;
                return '<div class="flex gap-2 items-start" data-pkey="' + key + '" data-html="' + (html ? 1 : 0) + '">' +
                    '<div class="flex-1"><div class="text-[11px] text-teal-900/40 mb-1">' + esc(key) + (ov[key] ? ' · <span class="text-gold">изменено</span>' : "") + (html ? " · с оформлением (теги &lt;br&gt;, &lt;span&gt; не удаляйте)" : "") + "</div>" +
                    (long || html ? '<textarea rows="' + Math.min(6, Math.ceil(v.length / 90) + 1) + '" class="fld p-val' + (html ? " font-mono text-xs" : "") + '">' + esc(v) + "</textarea>"
                        : '<input class="fld p-val" value="' + esc(v) + '">') +
                    "</div>" + (ov[key] ? '<button type="button" class="btn btn-line !px-2 mt-5 p-reset" title="Вернуть исходный текст">↺</button>' : "") + "</div>";
            }).join("") + "</section>").join("") || '<p class="card">На этой странице нет редактируемых текстов.</p>';

        $$(".p-reset").forEach((b) => b.onclick = async () => {
            const key = b.closest("[data-pkey]").dataset.pkey;
            if (!confirm("Вернуть исходный текст для «" + key + "» на всех языках?")) return;
            const { error } = await db.from("page_texts").delete().eq("page", page).eq("key", key);
            if (error) return toast("Ошибка: " + error.message, false);
            toast("Исходный текст возвращён"); renderPages(page, lang);
        });

        $("#p-save").onclick = async () => {
            const st = $("#p-status"), btn = $("#p-save");
            const changed = $$("[data-pkey]").filter((row) => $(".p-val", row).value !== cur(row.dataset.pkey, lang));
            if (!changed.length) return toast("Нет изменений");
            btn.disabled = true;
            try {
                const rows = [];
                const items = changed.map((row) => ({ key: row.dataset.pkey, html: row.dataset.html === "1", value: $(".p-val", row).value }));
                items.forEach((it) => rows.push({ page, key: it.key, lang, value: it.value }));
                if (lang === "ru") {
                    const plain = items.filter((it) => !it.html);
                    for (const l of TGSTranslate.TARGETS) {
                        if (!plain.length) break;
                        st.textContent = "Перевожу (" + l.toUpperCase() + ")…";
                        const tr = await TGSTranslate.translateList(plain.map((it) => it.value), "ru", l);
                        plain.forEach((it, i) => rows.push({ page, key: it.key, lang: l, value: tr[i] || it.value }));
                    }
                }
                st.textContent = "Сохраняю…";
                const { error } = await db.from("page_texts").upsert(rows.map((r) => Object.assign(r, { updated_at: new Date().toISOString() })));
                if (error) throw error;
                toast("Сохранено: " + changed.length + (lang === "ru" ? " (с переводом)" : ""));
                renderPages(page, lang);
            } catch (err) { toast("Ошибка: " + (err.message || err), false); btn.disabled = false; st.textContent = ""; }
        };
    }

    // ═══════════════ TELEGRAM ═══════════════
    async function renderSettings() {
        root.innerHTML = '<h1 class="font-serif text-3xl font-bold mb-6">Telegram-бот</h1>' +
            '<div class="grid lg:grid-cols-2 gap-6"><div class="card space-y-4"><h2 class="font-serif text-xl font-bold">Админы бота</h2>' +
            '<p class="text-sm text-teal-900/70">Только эти люди смогут добавлять туры через бота и будут получать уведомления о новых заявках. ' +
            'Чтобы узнать свой Telegram ID — напишите боту <b>/start</b>, он ответит вашим ID.</p>' +
            '<div id="tglist">Загрузка…</div>' +
            '<form id="tgadd" class="flex gap-2"><input name="id" class="fld" placeholder="Telegram ID, например 123456789" required><input name="name" class="fld" placeholder="Имя"><button class="btn btn-main">Добавить</button></form></div>' +
            '<div class="card text-sm space-y-2 text-teal-900/80"><h2 class="font-serif text-xl font-bold text-teal-900">Команды бота</h2>' +
            "<p><b>/newtour</b> — добавить тур по шагам (бот задаёт вопросы, можно присылать фото)</p>" +
            "<p><b>/tours</b> — список туров, скрыть / опубликовать</p>" +
            "<p><b>/orders</b> — новые заявки с кнопками «Подтвердить», «Оплачено», «Отменить»</p>" +
            "<p><b>/clients</b> — последние клиенты и их бонусы</p>" +
            "<p><b>/cancel</b> — прервать добавление тура</p></div></div>";
        async function load() {
            const { data } = await db.from("telegram_admins").select("*").order("added_at");
            $("#tglist").innerHTML = (data || []).length ? data.map((a) =>
                '<div class="flex justify-between items-center border-b border-teal-900/10 py-2"><span><b>' + esc(a.name || "—") + '</b> <span class="text-teal-900/50">' + a.tg_id + "</span></span>" +
                '<button class="btn btn-red !py-1 text-xs" data-rm="' + a.tg_id + '">Убрать</button></div>').join("") : '<p class="text-sm text-teal-900/50">Пока никого нет.</p>';
            $$("[data-rm]").forEach((b) => b.onclick = async () => {
                if (!confirm("Убрать этого админа из бота?")) return;
                await db.from("telegram_admins").delete().eq("tg_id", b.dataset.rm); load();
            });
        }
        $("#tgadd").addEventListener("submit", async (e) => {
            e.preventDefault();
            const id = parseInt(e.target.id.value.trim(), 10);
            if (!id) return toast("ID — это число", false);
            const { error } = await db.from("telegram_admins").upsert({ tg_id: id, name: e.target.name.value.trim() || null });
            if (error) return toast("Ошибка: " + error.message, false);
            e.target.reset(); load(); toast("Добавлено");
        });
        load();
    }

    (async function () {
        db = await TGS.ready;
        if (!db) {
            root.innerHTML = '<div class="card max-w-lg mx-auto text-center">Не настроено подключение к базе. Вставьте Publishable key в файл <code>js/tgs-config.js</code>.</div>';
            return;
        }
        start();
    })();
})();
