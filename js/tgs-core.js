// tgs-core.js — подключение к базе (Supabase), кнопка «Кабинет» в меню,
// карточки туров из базы. Подключается автоматически из lang.js.
(function () {
    if (window.TGS) return;

    const SUPABASE_JS = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
    const LANGS = ["en", "ru", "fr", "de", "tr"];

    // ── Тексты интерфейса для новых функций (5 языков) ──
    const UI = {
        en: {
            nav_account: "My Account", nav_login: "Sign in",
            tp_where: "Where?", tp_who: "Who?", tp_why: "Why?",
            tp_days: "Days", tp_duration: "Duration", tp_from: "from", tp_price_pp: "Price Per Person",
            tp_people: "People", tp_discount: "Discount", tp_itinerary: "Itinerary",
            tp_inc_title: "What's Included", tp_inc_yes: "Included", tp_inc_no: "Not Included",
            tp_dur_note: "This will be enough to explore and go on excursions.",
            tp_price_note: "Accommodation, insurance, transport, and excursions are included.",
            tp_group_note: "We enjoy organizing tours for small groups of like-minded people.",
            tp_disc_note: "A special offer for this tour — ask us for details.",
            tp_book: "Book this tour", tp_cashback: "Get {p}% cashback to your TGS account after the trip",
            tp_not_found: "Tour not found", tp_back: "Back to tours",
            bk_title: "Tour booking", bk_people: "Number of travelers", bk_date: "Preferred start date",
            bk_comment: "Comment (optional)", bk_use_bonus: "Pay with bonuses", bk_balance: "Your balance",
            bk_total: "Total", bk_submit: "Send booking", bk_login_needed: "Please sign in or register to book a tour and receive cashback.",
            bk_success: "Thank you! Your booking has been sent. Our manager will contact you shortly.",
            bk_error: "Could not send booking. Please try again or contact us on Telegram.",
            bk_cancel: "Cancel", bk_max_bonus: "up to {p}% of the price can be paid with bonuses"
        },
        ru: {
            nav_account: "Кабинет", nav_login: "Войти",
            tp_where: "Куда?", tp_who: "Для кого?", tp_why: "Почему?",
            tp_days: "дней", tp_duration: "Длительность", tp_from: "от", tp_price_pp: "Цена за человека",
            tp_people: "человек", tp_discount: "Скидка", tp_itinerary: "Программа тура",
            tp_inc_title: "Что включено", tp_inc_yes: "Включено", tp_inc_no: "Не включено",
            tp_dur_note: "Этого достаточно, чтобы всё увидеть и съездить на экскурсии.",
            tp_price_note: "Проживание, страховка, транспорт и экскурсии включены.",
            tp_group_note: "Мы любим собирать небольшие группы единомышленников.",
            tp_disc_note: "Специальное предложение на этот тур — уточняйте детали.",
            tp_book: "Забронировать тур", tp_cashback: "Кэшбэк {p}% на ваш счёт TGS после поездки",
            tp_not_found: "Тур не найден", tp_back: "Вернуться к турам",
            bk_title: "Бронирование тура", bk_people: "Количество путешественников", bk_date: "Желаемая дата начала",
            bk_comment: "Комментарий (необязательно)", bk_use_bonus: "Оплатить бонусами", bk_balance: "Ваш баланс",
            bk_total: "Итого", bk_submit: "Отправить заявку", bk_login_needed: "Войдите или зарегистрируйтесь, чтобы забронировать тур и получать кэшбэк.",
            bk_success: "Спасибо! Заявка отправлена. Наш менеджер скоро с вами свяжется.",
            bk_error: "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в Telegram.",
            bk_cancel: "Отмена", bk_max_bonus: "бонусами можно оплатить до {p}% стоимости"
        },
        fr: {
            nav_account: "Mon compte", nav_login: "Connexion",
            tp_where: "Où ?", tp_who: "Pour qui ?", tp_why: "Pourquoi ?",
            tp_days: "jours", tp_duration: "Durée", tp_from: "à partir de", tp_price_pp: "Prix par personne",
            tp_people: "personnes", tp_discount: "Réduction", tp_itinerary: "Itinéraire",
            tp_inc_title: "Ce qui est inclus", tp_inc_yes: "Inclus", tp_inc_no: "Non inclus",
            tp_dur_note: "Suffisant pour tout découvrir et profiter des excursions.",
            tp_price_note: "Hébergement, assurance, transport et excursions inclus.",
            tp_group_note: "Nous aimons organiser des voyages en petits groupes.",
            tp_disc_note: "Offre spéciale pour ce circuit — demandez-nous les détails.",
            tp_book: "Réserver ce circuit", tp_cashback: "{p}% de cashback sur votre compte TGS après le voyage",
            tp_not_found: "Circuit introuvable", tp_back: "Retour aux circuits",
            bk_title: "Réservation", bk_people: "Nombre de voyageurs", bk_date: "Date de départ souhaitée",
            bk_comment: "Commentaire (facultatif)", bk_use_bonus: "Payer avec mes bonus", bk_balance: "Votre solde",
            bk_total: "Total", bk_submit: "Envoyer la réservation", bk_login_needed: "Connectez-vous ou inscrivez-vous pour réserver et recevoir du cashback.",
            bk_success: "Merci ! Votre réservation a été envoyée. Notre conseiller vous contactera rapidement.",
            bk_error: "Échec de l'envoi. Réessayez ou écrivez-nous sur Telegram.",
            bk_cancel: "Annuler", bk_max_bonus: "jusqu'à {p}% du prix payable en bonus"
        },
        de: {
            nav_account: "Mein Konto", nav_login: "Anmelden",
            tp_where: "Wohin?", tp_who: "Für wen?", tp_why: "Warum?",
            tp_days: "Tage", tp_duration: "Dauer", tp_from: "ab", tp_price_pp: "Preis pro Person",
            tp_people: "Personen", tp_discount: "Rabatt", tp_itinerary: "Reiseverlauf",
            tp_inc_title: "Leistungen", tp_inc_yes: "Inklusive", tp_inc_no: "Nicht inklusive",
            tp_dur_note: "Genug Zeit für Besichtigungen und Ausflüge.",
            tp_price_note: "Unterkunft, Versicherung, Transport und Ausflüge inklusive.",
            tp_group_note: "Wir organisieren gerne Reisen für kleine Gruppen.",
            tp_disc_note: "Sonderangebot für diese Tour — fragen Sie uns nach Details.",
            tp_book: "Diese Tour buchen", tp_cashback: "{p}% Cashback auf Ihr TGS-Konto nach der Reise",
            tp_not_found: "Tour nicht gefunden", tp_back: "Zurück zu den Touren",
            bk_title: "Tourbuchung", bk_people: "Anzahl der Reisenden", bk_date: "Gewünschtes Startdatum",
            bk_comment: "Kommentar (optional)", bk_use_bonus: "Mit Bonus bezahlen", bk_balance: "Ihr Guthaben",
            bk_total: "Gesamt", bk_submit: "Buchung senden", bk_login_needed: "Bitte melden Sie sich an oder registrieren Sie sich, um zu buchen und Cashback zu erhalten.",
            bk_success: "Vielen Dank! Ihre Buchung wurde gesendet. Wir melden uns in Kürze.",
            bk_error: "Buchung konnte nicht gesendet werden. Bitte erneut versuchen oder bei Telegram schreiben.",
            bk_cancel: "Abbrechen", bk_max_bonus: "bis zu {p}% des Preises mit Bonus bezahlbar"
        },
        tr: {
            nav_account: "Hesabım", nav_login: "Giriş",
            tp_where: "Nereye?", tp_who: "Kimler için?", tp_why: "Neden?",
            tp_days: "Gün", tp_duration: "Süre", tp_from: "başlayan fiyatlarla", tp_price_pp: "Kişi Başı Fiyat",
            tp_people: "Kişi", tp_discount: "İndirim", tp_itinerary: "Tur Programı",
            tp_inc_title: "Fiyata Dahil Olanlar", tp_inc_yes: "Dahil", tp_inc_no: "Dahil Değil",
            tp_dur_note: "Keşfetmek ve gezilere katılmak için yeterli bir süre.",
            tp_price_note: "Konaklama, sigorta, ulaşım ve geziler dahildir.",
            tp_group_note: "Benzer ruhlu küçük gruplar için turlar düzenliyoruz.",
            tp_disc_note: "Bu tura özel kampanya — detaylar için bize yazın.",
            tp_book: "Bu turu rezerve et", tp_cashback: "Seyahat sonrası TGS hesabınıza %{p} nakit iade",
            tp_not_found: "Tur bulunamadı", tp_back: "Turlara dön",
            bk_title: "Tur rezervasyonu", bk_people: "Yolcu sayısı", bk_date: "Tercih edilen başlangıç tarihi",
            bk_comment: "Yorum (isteğe bağlı)", bk_use_bonus: "Bonusla öde", bk_balance: "Bakiyeniz",
            bk_total: "Toplam", bk_submit: "Rezervasyonu gönder", bk_login_needed: "Rezervasyon yapmak ve nakit iade kazanmak için giriş yapın veya kayıt olun.",
            bk_success: "Teşekkürler! Rezervasyonunuz iletildi. En kısa sürede sizinle iletişime geçeceğiz.",
            bk_error: "Rezervasyon gönderilemedi. Tekrar deneyin veya Telegram'dan yazın.",
            bk_cancel: "İptal", bk_max_bonus: "fiyatın %{p}'ine kadarı bonusla ödenebilir"
        }
    };

    if (window.TGS_COMMON_TRANSLATIONS) {
        LANGS.forEach((l) => Object.assign(window.TGS_COMMON_TRANSLATIONS[l] = window.TGS_COMMON_TRANSLATIONS[l] || {}, UI[l]));
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = src;
            s.onload = resolve;
            s.onerror = () => reject(new Error("Failed to load " + src));
            document.head.appendChild(s);
        });
    }

    const TGS = (window.TGS = {});
    TGS.LANGS = LANGS;

    TGS.ready = (async () => {
        if (!window.TGS_CONFIG) await loadScript("js/tgs-config.js");
        const cfg = window.TGS_CONFIG || {};
        if (!cfg.SUPABASE_KEY || cfg.SUPABASE_KEY.indexOf("sb_") !== 0 && cfg.SUPABASE_KEY.indexOf("eyJ") !== 0) {
            console.warn("TGS: Supabase key is not configured (js/tgs-config.js)");
            return null;
        }
        if (!window.supabase) await loadScript(SUPABASE_JS);
        TGS.db = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_KEY);
        return TGS.db;
    })().catch((e) => { console.error(e); return null; });

    // ── Утилиты ──
    TGS.esc = function (s) {
        return String(s == null ? "" : s)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    };
    TGS.money = function (n) {
        const v = Number(n || 0);
        return "$" + v.toLocaleString("en-US", { maximumFractionDigits: v % 1 ? 2 : 0 });
    };
    TGS.t = function (key, vars) {
        let s = (window.tgsTranslate && window.tgsTranslate(key)) || "";
        if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(vars[k]); });
        return s;
    };
    TGS.pick = function (content, lang) {
        content = content || {};
        return content[lang] || content.en || content.ru || {};
    };
    TGS.tourUrl = function (slug) { return "tour.html?t=" + encodeURIComponent(slug); };
    TGS.cashbackPercent = function () { return (window.TGS_CONFIG && window.TGS_CONFIG.CASHBACK_PERCENT) || 5; };

    // Добавить тексты в словарь страницы. texts: { key: (lang) => string }
    TGS.registerTexts = function (texts) {
        const pt = (window.PAGE_TRANSLATIONS = window.PAGE_TRANSLATIONS || {});
        LANGS.forEach((l) => {
            pt[l] = pt[l] || {};
            Object.keys(texts).forEach((k) => { pt[l][k] = texts[k](l); });
        });
    };
    TGS.applyLang = function () {
        if (window.setLanguage) window.setLanguage(window.tgsLang || "en");
    };
    TGS.refreshUi = function () {
        if (window.lucide) window.lucide.createIcons();
        if (window.AOS) window.AOS.refreshHard ? window.AOS.refreshHard() : window.AOS.refresh();
    };

    // ── Карточка тура (тот же вид, что у существующих карточек) ──
    TGS.cardHtml = function (tour, variant, delay) {
        const id = "dbt_" + tour.id.replace(/-/g, "").slice(0, 12);
        const priceHtml = (l) => {
            const from = (UI[l] && UI[l].tp_from) || "from";
            return from + ' <span class="text-gold font-bold">' + TGS.money(tour.price) + "</span>";
        };
        TGS.registerTexts({
            [id + "_cities"]: (l) => TGS.pick(tour.content, l).cities_line || "",
            [id + "_title"]: (l) => TGS.pick(tour.content, l).title || "",
            [id + "_desc"]: (l) => TGS.pick(tour.content, l).short_desc || "",
            [id + "_price"]: priceHtml
        });
        const ru = TGS.pick(tour.content, window.tgsLang || "en");
        const home = variant === "home";
        return (
            '<a href="' + TGS.tourUrl(tour.slug) + '" class="group cursor-pointer image-zoom block" data-aos="fade-up" data-aos-delay="' + (delay || 100) + '">' +
                '<div class="overflow-hidden ' + (home ? "h-64 md:h-80 mb-4 md:mb-6 rounded-lg" : "h-80 mb-6 rounded-xl") + ' shadow-sm">' +
                    '<img src="' + TGS.esc(tour.cover_image || "tgslogo.png") + '" alt="' + TGS.esc(ru.title) + '" class="w-full h-full object-cover" loading="lazy">' +
                "</div>" +
                '<div class="text-xs font-bold tracking-widest text-gold uppercase mb-2" data-i18n="' + id + '_cities">' + TGS.esc(ru.cities_line) + "</div>" +
                '<h3 class="font-serif ' + (home ? "text-xl md:text-2xl" : "text-2xl") + ' text-teal-900 mb-2" data-i18n="' + id + '_title">' + TGS.esc(ru.title) + "</h3>" +
                '<p class="text-teal-900/70 font-light text-sm mb-4 line-clamp-2" data-i18n="' + id + '_desc">' + TGS.esc(ru.short_desc) + "</p>" +
                '<div class="text-teal-900 font-medium mb-4" data-i18n-html="' + id + '_price">' + priceHtml(window.tgsLang || "en") + "</div>" +
                '<span class="inline-block bg-teal-900 text-cream px-6 py-3 text-sm font-medium tracking-wide group-hover:bg-gold transition duration-300' + (home ? "" : " rounded-sm shadow-sm") + '" data-i18n="btn_learn_more">Learn More</span>' +
            "</a>"
        );
    };

    // Контейнеры с атрибутом data-db-tours="home" | "uzbekistan" | "central-asia" | "worldwide"
    async function renderTourGrids() {
        const grids = document.querySelectorAll("[data-db-tours]");
        if (!grids.length) return;
        const db = await TGS.ready;
        if (!db) return;
        for (const grid of grids) {
            const kind = grid.getAttribute("data-db-tours");
            let q = db.from("tours")
                .select("id,slug,price,cover_image,content,category,show_on_home,sort_order")
                .eq("status", "published")
                .order("sort_order", { ascending: true })
                .order("created_at", { ascending: false });
            q = kind === "home" ? q.eq("show_on_home", true) : q.eq("category", kind);
            const { data, error } = await q;
            if (error) { console.error(error); continue; }
            const already = grid.querySelectorAll("a").length;
            grid.insertAdjacentHTML("beforeend",
                (data || []).map((t, i) => TGS.cardHtml(t, kind === "home" ? "home" : "list", ((already + i) % 4 + 1) * 100)).join(""));
            window.dispatchEvent(new CustomEvent("tgsToursRendered", { detail: { kind, grid, tours: data || [] } }));
        }
        TGS.applyLang();
        TGS.refreshUi();
    }

    // ── Кнопка «Войти / Кабинет» рядом с выбором языка ──
    async function mountAccountButton() {
        const switchers = document.querySelectorAll("nav .lang-switcher");
        if (!switchers.length || document.querySelector(".tgs-account-btn")) return;
        switchers.forEach((sw, i) => {
            const a = document.createElement("a");
            a.href = "account.html";
            a.className = "tgs-account-btn flex items-center gap-1.5 text-teal-900 hover:text-gold transition " +
                (i === 0 ? "px-3 py-2 text-sm font-medium border border-teal-900/20 rounded" : "px-2.5 py-1.5 text-xs font-medium border border-teal-900/20 rounded");
            a.innerHTML = '<i data-lucide="user" class="' + (i === 0 ? "w-4 h-4" : "w-3.5 h-3.5") + ' text-gold"></i>' +
                '<span class="' + (i === 0 ? "" : "hidden sm:inline") + '" data-i18n="nav_login">' + TGS.esc(TGS.t("nav_login") || "Sign in") + "</span>";
            sw.parentNode.insertBefore(a, sw);
        });
        if (window.lucide) window.lucide.createIcons();

        const db = await TGS.ready;
        if (!db) return;
        const { data } = await db.auth.getSession();
        if (data && data.session) {
            document.querySelectorAll(".tgs-account-btn span").forEach((s) => {
                s.setAttribute("data-i18n", "nav_account");
                s.textContent = TGS.t("nav_account");
            });
        }
    }

    // ── Тексты страницы, исправленные в админке (таблица page_texts) ──
    TGS.pageName = function () {
        return (location.pathname.split("/").pop() || "index.html").toLowerCase();
    };
    async function loadPageTexts() {
        if (!window.PAGE_TRANSLATIONS) return;
        const db = await TGS.ready;
        if (!db) return;
        const { data, error } = await db.from("page_texts").select("key,lang,value").eq("page", TGS.pageName());
        if (error || !data || !data.length) return;
        const pt = window.PAGE_TRANSLATIONS;
        data.forEach((r) => { pt[r.lang] = pt[r.lang] || {}; pt[r.lang][r.key] = r.value; });
        TGS.applyLang();
    }

    function init() {
        mountAccountButton();
        renderTourGrids();
        loadPageTexts();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
