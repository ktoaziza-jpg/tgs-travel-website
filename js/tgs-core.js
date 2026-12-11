// tgs-core.js — подключение к базе (Supabase), кнопка «Кабинет» в меню,
// карточки туров из базы. Подключается автоматически из lang.js.
(function () {
    if (window.TGS) return;

    const SUPABASE_JS = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
    const LANGS = ["en", "ru", "fr", "de", "tr"];

    // ── Тексты интерфейса для новых функций (5 языков) ──
    const UI = {
        en: {
            nav_privacy: "Privacy Policy", pp_consent_reg: "I agree to the processing of my personal data in accordance with the <a href=\"privacy\" target=\"_blank\" class=\"underline text-teal-500 hover:text-gold\">Privacy Policy</a>", pp_form_note: "By sending this form, you agree to the processing of your personal data under our <a href=\"privacy\" target=\"_blank\" class=\"underline hover:text-gold\">Privacy Policy</a>.",
            q_wa: "Message us on WhatsApp", q_tg: "Message us on Telegram", tp_ask_wa: "Ask on WhatsApp", tp_ask_tg: "Ask on Telegram", tp_wa_text: "Hello! I'm interested in the tour",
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
            nav_privacy: "Политика конфиденциальности", pp_consent_reg: "Я соглашаюсь на обработку моих персональных данных в соответствии с <a href=\"privacy\" target=\"_blank\" class=\"underline text-teal-500 hover:text-gold\">Политикой конфиденциальности</a>", pp_form_note: "Отправляя форму, вы соглашаетесь на обработку персональных данных согласно <a href=\"privacy\" target=\"_blank\" class=\"underline hover:text-gold\">Политике конфиденциальности</a>.",
            q_wa: "Написать в WhatsApp", q_tg: "Написать в Telegram", tp_ask_wa: "Спросить в WhatsApp", tp_ask_tg: "Спросить в Telegram", tp_wa_text: "Здравствуйте! Меня интересует тур",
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
            nav_privacy: "Politique de confidentialité", pp_consent_reg: "J'accepte le traitement de mes données personnelles conformément à la <a href=\"privacy\" target=\"_blank\" class=\"underline text-teal-500 hover:text-gold\">Politique de confidentialité</a>", pp_form_note: "En envoyant ce formulaire, vous acceptez le traitement de vos données selon notre <a href=\"privacy\" target=\"_blank\" class=\"underline hover:text-gold\">Politique de confidentialité</a>.",
            q_wa: "Écrivez-nous sur WhatsApp", q_tg: "Écrivez-nous sur Telegram", tp_ask_wa: "Question sur WhatsApp", tp_ask_tg: "Question sur Telegram", tp_wa_text: "Bonjour ! Je suis intéressé(e) par le circuit",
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
            nav_privacy: "Datenschutz", pp_consent_reg: "Ich stimme der Verarbeitung meiner personenbezogenen Daten gemäß der <a href=\"privacy\" target=\"_blank\" class=\"underline text-teal-500 hover:text-gold\">Datenschutzerklärung</a> zu", pp_form_note: "Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten gemäß unserer <a href=\"privacy\" target=\"_blank\" class=\"underline hover:text-gold\">Datenschutzerklärung</a> zu.",
            q_wa: "Schreiben Sie uns auf WhatsApp", q_tg: "Schreiben Sie uns auf Telegram", tp_ask_wa: "Frage per WhatsApp", tp_ask_tg: "Frage per Telegram", tp_wa_text: "Hallo! Ich interessiere mich für die Tour",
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
            nav_privacy: "Gizlilik Politikası", pp_consent_reg: "Kişisel verilerimin <a href=\"privacy\" target=\"_blank\" class=\"underline text-teal-500 hover:text-gold\">Gizlilik Politikası</a> uyarınca işlenmesini kabul ediyorum", pp_form_note: "Bu formu göndererek kişisel verilerinizin <a href=\"privacy\" target=\"_blank\" class=\"underline hover:text-gold\">Gizlilik Politikamız</a> uyarınca işlenmesini kabul edersiniz.",
            q_wa: "WhatsApp'tan yazın", q_tg: "Telegram'dan yazın", tp_ask_wa: "WhatsApp'tan sor", tp_ask_tg: "Telegram'dan sor", tp_wa_text: "Merhaba! Şu tur ile ilgileniyorum:",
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
        if (!window.TGS_CONFIG) await loadScript("js/tgs-config.js?v=2");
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
    // Сумма в долларах (бронирования, бонусы, админка — всегда USD)
    TGS.money = function (n) {
        const v = Number(n || 0);
        return "$" + v.toLocaleString("en-US", { maximumFractionDigits: v % 1 ? 2 : 0 });
    };

    // ── Валюта для показа цен туров (USD / EUR / RUB / UZS) ──
    // Цены в базе в долларах; остальные валюты — пересчёт по курсу (≈).
    const CUR = {
        USD: { sign: "$", round: 1 },
        EUR: { sign: "€", round: 1 },
        RUB: { sign: "₽", round: 100, after: true },
        UZS: { sign: "so'm", round: 10000, after: true }
    };
    const FALLBACK_RATES = { USD: 1, EUR: 0.92, RUB: 90, UZS: 12700 };
    let rates = FALLBACK_RATES;
    try {
        const saved = JSON.parse(localStorage.getItem("tgs_rates") || "null");
        if (saved && saved.rates) rates = Object.assign({}, FALLBACK_RATES, saved.rates);
    } catch (e) { /* ignore */ }
    TGS.currency = function () {
        const c = localStorage.getItem("tgs_cur");
        return CUR[c] ? c : "USD";
    };
    TGS.formatPrice = function (usd, cur) {
        cur = cur || TGS.currency();
        const c = CUR[cur], v = Number(usd || 0) * (rates[cur] || 1);
        const r = Math.round(v / c.round) * c.round;
        if (cur === "USD") return TGS.money(usd);
        const num = r.toLocaleString(cur === "EUR" ? "en-US" : "ru-RU");
        const sign = cur === "UZS" ? (window.tgsLang === "ru" ? "сум" : "UZS") : c.sign;
        return "≈ " + (c.after ? num + " " + sign : sign + num);
    };
    // HTML-цена, которая сама пересчитывается при смене валюты
    TGS.price = function (usd) {
        return '<span data-usd="' + Number(usd || 0) + '">' + TGS.formatPrice(usd) + "</span>";
    };
    function refreshPrices() {
        document.querySelectorAll("[data-usd]").forEach((el) => { el.textContent = TGS.formatPrice(el.getAttribute("data-usd")); });
        document.querySelectorAll(".tgs-cur-select").forEach((s) => { s.value = TGS.currency(); });
        document.querySelectorAll(".tgs-cur-row [data-cur]").forEach((b) => {
            const on = b.dataset.cur === TGS.currency();
            b.className = "py-2 text-sm font-medium border rounded transition " + (on ? "bg-teal-900 text-cream border-teal-900" : "border-teal-900/20 text-teal-900");
        });
    }
    TGS.setCurrency = function (cur) {
        if (!CUR[cur]) return;
        localStorage.setItem("tgs_cur", cur);
        refreshPrices();
        window.dispatchEvent(new CustomEvent("currencyChanged", { detail: { cur } }));
    };
    async function loadRates() {
        try {
            const saved = JSON.parse(localStorage.getItem("tgs_rates") || "null");
            if (saved && Date.now() - saved.time < 12 * 3600 * 1000) return;
            const res = await fetch("https://open.er-api.com/v6/latest/USD");
            const j = await res.json();
            if (j && j.rates && j.rates.EUR) {
                const r = { USD: 1, EUR: j.rates.EUR, RUB: j.rates.RUB, UZS: j.rates.UZS };
                localStorage.setItem("tgs_rates", JSON.stringify({ time: Date.now(), rates: r }));
                rates = Object.assign({}, FALLBACK_RATES, r);
                refreshPrices();
            }
        } catch (e) { /* остаёмся на сохранённом курсе */ }
    }
    window.addEventListener("languageChanged", () => setTimeout(refreshPrices, 0));

    // ── WhatsApp / Telegram ──
    const PHONE = "998931849144";      // телефон и Telegram
    const WHATSAPP = "998931815191";   // WhatsApp
    TGS.whatsappUrl = function (text) { return "https://wa.me/" + WHATSAPP + (text ? "?text=" + encodeURIComponent(text) : ""); };
    TGS.telegramUrl = function () { return "https://t.me/+" + PHONE; };
    const SVG = {
        whatsapp: '<path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>' +
            '<path fill="currentColor" d="M8.6 7.4c.2-.4.5-.4.8-.4h.6c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .5-.1.7l-.6.7c-.1.2-.2.4 0 .6.4.7 1 1.4 1.6 1.9.6.5 1.2.9 1.9 1.2.2.1.4 0 .6-.1l.8-.9c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .5-.1 1.1-.5 1.5-.5.5-1.3.9-2.1.8-1.1-.1-2.6-.6-4.2-2-1.7-1.5-2.7-3.2-3-4.3-.3-1 0-1.8.5-2.3z"/>',
        instagram: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>',
        facebook: '<path fill="currentColor" d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.6 1.6-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4v3.2h2.8v8h3.3z"/>',
        telegram: '<path fill="currentColor" d="M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5.1-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.2 9.4-8.5c.4-.4-.1-.6-.6-.2L5.8 13.5l-5-1.6c-1.1-.3-1.1-1.1.2-1.6L20.5 2.8c.9-.3 1.7.2 1.4 1.5z"/>'
    };
    TGS.icon = function (name, cls) {
        return '<svg viewBox="0 0 24 24" class="' + (cls || "w-5 h-5") + '" aria-hidden="true">' + SVG[name] + "</svg>";
    };
    // В новых версиях иконок lucide нет логотипов соцсетей — рисуем их сами
    function fixSocialIcons() {
        document.querySelectorAll('i[data-lucide="instagram"], i[data-lucide="facebook"]').forEach((el) => {
            const span = document.createElement("span");
            span.className = "inline-flex";
            span.innerHTML = TGS.icon(el.getAttribute("data-lucide"), el.getAttribute("class") || "w-5 h-5");
            el.replaceWith(span);
        });
    }

    // ── Политика конфиденциальности: ссылка в подвале и пометка под формами ──
    function mountPrivacy() {
        document.querySelectorAll('[data-i18n="footer_rights"]').forEach((el) => {
            if (el.parentNode.querySelector(".tgs-privacy-link")) return;
            const a = document.createElement("a");
            a.href = "privacy";
            a.className = "tgs-privacy-link block text-center text-cream/40 hover:text-gold text-xs mt-2 transition";
            a.setAttribute("data-i18n", "nav_privacy");
            a.textContent = TGS.t("nav_privacy") || "Privacy Policy";
            el.parentNode.insertBefore(a, el.nextSibling);
        });
        document.querySelectorAll("form[data-tgs-form]").forEach((f) => {
            if (f.querySelector(".tgs-pp-note")) return;
            const n = document.createElement("p");
            n.className = "tgs-pp-note text-[11px] leading-snug opacity-60 mt-2";
            n.setAttribute("data-i18n-html", "pp_form_note");
            n.innerHTML = TGS.t("pp_form_note");
            const btn = f.querySelector('button[type="submit"]');
            if (btn && btn.parentNode === f) btn.insertAdjacentElement("afterend", n); else f.appendChild(n);
        });
    }

    // ── Значок «Tourist Friendly» (tourist.com) в подвале, под соцсетями ──
    function mountTouristBadge() {
        const desc = document.querySelector('footer [data-i18n="footer_desc"]');
        if (!desc || document.querySelector(".tgs-tourist-badge")) return;
        const l = window.tgsLang || document.documentElement.lang || "en";
        const bl = ["en", "de", "fr", "tr"].indexOf(l) !== -1 ? l : "en";
        const a = document.createElement("a");
        a.className = "tgs-tourist-badge inline-block mt-6 opacity-90 hover:opacity-100 transition";
        a.href = "https://tourist.com/p/125291?s=website";
        a.target = "_blank";
        a.rel = "noopener";
        a.innerHTML = '<img src="https://badge.tourist.com/badge/125291.svg?variant=award&theme=light&msg=discount&lang=' + bl + '&v=2" width="132" height="156" loading="lazy" alt="Tourist Friendly 2026 – verified partner on Tourist.com" style="border:0;width:100px;max-width:100%;height:auto">';
        desc.parentNode.appendChild(a);
    }

    function mountQuickContacts() {
        if (document.getElementById("tgs-quick") || /\/admin(\.html)?$/.test(location.pathname)) return;
        const box = document.createElement("div");
        box.id = "tgs-quick";
        box.className = "fixed right-5 bottom-20 z-[89] flex flex-col items-end gap-3";
        const btn = (href, icon, bg, key, label) =>
            '<a href="' + href + '" target="_blank" rel="noopener" aria-label="' + label + '" class="group flex items-center gap-2">' +
            '<span class="hidden md:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition bg-white text-teal-900 text-xs font-medium px-3 py-1.5 rounded-full shadow" data-i18n="' + key + '">' + label + "</span>" +
            '<span class="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition" style="background:' + bg + '">' + TGS.icon(icon, "w-6 h-6") + "</span></a>";
        box.innerHTML = btn(TGS.whatsappUrl(""), "whatsapp", "#25D366", "q_wa", "WhatsApp") + btn(TGS.telegramUrl(), "telegram", "#229ED9", "q_tg", "Telegram");
        document.body.appendChild(box);
    }

    function mountCurrencySelect() {
        const switchers = document.querySelectorAll("nav .lang-switcher");
        if (!switchers.length || document.querySelector(".tgs-cur-select")) return;
        // Компьютер: выпадающий список рядом с языком
        const sw = switchers[0];
        const s = document.createElement("select");
        s.className = "tgs-cur-select bg-transparent text-teal-900 font-medium border border-teal-900/20 rounded cursor-pointer hover:border-gold focus:border-gold px-2 py-2 text-sm";
        s.setAttribute("aria-label", "Currency");
        s.innerHTML = Object.keys(CUR).map((c) => '<option value="' + c + '">' + (c === "UZS" ? "" : CUR[c].sign + " ") + c + "</option>").join("");
        s.value = TGS.currency();
        s.addEventListener("change", () => TGS.setCurrency(s.value));
        sw.parentNode.insertBefore(s, sw);

        // Телефон: кнопки валют внутри мобильного меню (в шапке нет места)
        const mm = document.getElementById("mobile-menu");
        if (mm) {
            const row = document.createElement("div");
            row.className = "tgs-cur-row grid grid-cols-4 gap-2 mb-6 border-b border-teal-900/10 pb-6";
            row.innerHTML = Object.keys(CUR).map((c) => '<button type="button" data-cur="' + c + '" class="py-2 text-sm font-medium border rounded transition">' + c + "</button>").join("");
            row.querySelectorAll("[data-cur]").forEach((b) => b.addEventListener("click", () => TGS.setCurrency(b.dataset.cur)));
            const home = mm.querySelector("a");
            if (home && home.nextSibling) mm.insertBefore(row, home.nextSibling); else mm.appendChild(row);
        }
        refreshPrices();
    }
    TGS.t = function (key, vars) {
        let s = (window.tgsTranslate && window.tgsTranslate(key)) || "";
        if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(vars[k]); });
        return s;
    };
    TGS.pick = function (content, lang) {
        content = content || {};
        return content[lang] || content.en || content.ru || {};
    };
    // Ссылка для мессенджеров: у этих туров есть страница-превью с картинкой (tour-<адрес>.html)
    const PREVIEW_PAGES = ["orient-journey", "echoes-silk-road", "3stan", "majestic-minarets"];
    TGS.shareUrl = function (slug) {
        return location.origin + "/" + (PREVIEW_PAGES.indexOf(slug) !== -1 ? "tour-" + slug : "tour?t=" + encodeURIComponent(slug));
    };
    TGS.tourUrl = function (slug) { return "tour?t=" + encodeURIComponent(slug); };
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
            return from + ' <span class="text-gold font-bold">' + TGS.price(tour.price) + "</span>";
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
            a.href = "account";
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
        const n = (location.pathname.split("/").pop() || "index").toLowerCase(); return n.indexOf(".") === -1 ? n + ".html" : n;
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

    // ── Верхнее меню: пункты не переносятся и не налезают друг на друга ──
    // На экранах 1024–1279 px полное меню не помещается (особенно RU/FR/DE) — там показываем бургер.
    function mountNavFix() {
        if (document.getElementById("tgs-nav-fix")) return;
        const st = document.createElement("style");
        st.id = "tgs-nav-fix";
        st.textContent =
            "nav a, nav button, nav select, .tgs-account-btn{white-space:nowrap}" +
            "@media (min-width:1024px) and (max-width:1279.98px){nav .hidden.lg\\:flex{display:none!important}nav .lg\\:hidden{display:flex!important}}" +
            "@media (min-width:1280px) and (max-width:1439.98px){nav .space-x-10>:not([hidden])~:not([hidden]){margin-left:1.6rem!important}nav .space-x-5>:not([hidden])~:not([hidden]){margin-left:.75rem!important}}";
        document.head.appendChild(st);
    }
    mountNavFix();

    // Аналитика (GA4 + Яндекс Метрика). ID задаются в js/tgs-config.js; на админке не грузится.
    async function mountAnalytics() {
        if (window.__tgsAnalytics || /\/admin(\.html)?$/.test(location.pathname) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
        window.__tgsAnalytics = true;
        if (!window.TGS_CONFIG) { try { await loadScript("js/tgs-config.js?v=2"); } catch (e) { return; } }
        const cfg = window.TGS_CONFIG || {};
        const ga = String(cfg.GA_ID || "").trim(), ym = String(cfg.YM_ID || "").trim();
        if (/^G-[A-Z0-9]+$/i.test(ga)) {
            const s = document.createElement("script");
            s.async = true;
            s.src = "https://www.googletagmanager.com/gtag/js?id=" + ga;
            document.head.appendChild(s);
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { window.dataLayer.push(arguments); };
            window.gtag("js", new Date());
            window.gtag("config", ga, { anonymize_ip: true });
        }
        if (/^\d+$/.test(ym)) {
            (function (m, e, t, r, i) {
                m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
                m[i].l = 1 * new Date();
                const k = e.createElement(t); k.async = 1; k.src = r; e.head.appendChild(k);
            })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=" + ym, "ym");
            window.ym(Number(ym), "init", { ssr: true, webvisor: true, clickmap: true, ecommerce: "dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
        }
        // Цели: клики по WhatsApp / Telegram / почте / телефону и отправка форм
        const goal = (name) => {
            try { if (window.gtag) window.gtag("event", name, { page_path: location.pathname }); } catch (e) {}
            try { if (window.ym && /^\d+$/.test(ym)) window.ym(Number(ym), "reachGoal", name); } catch (e) {}
        };
        document.addEventListener("click", (e) => {
            const a = e.target.closest && e.target.closest("a[href]");
            if (!a) return;
            const h = a.getAttribute("href") || "";
            if (/wa\.me|whatsapp/i.test(h)) goal("click_whatsapp");
            else if (/t\.me\//i.test(h)) goal("click_telegram");
            else if (/^mailto:/i.test(h)) goal("click_email");
            else if (/^tel:/i.test(h)) goal("click_phone");
        }, true);
        document.addEventListener("submit", (e) => {
            const f = e.target;
            if (f && f.matches && f.matches("form[data-tgs-form]")) goal(location.pathname.indexOf("partners") >= 0 ? "form_b2b" : "form_request");
        }, true);
    }
    mountAnalytics();

    // Специальные возможности (версия для слабовидящих) — js/a11y.js, на всех страницах кроме админки
    function mountA11y() {
        if (window.__tgsA11y || /\/admin(\.html)?$/.test(location.pathname)) return;
        const s = document.createElement("script");
        s.src = "js/a11y.js?v=1";
        document.head.appendChild(s);
    }

    function init() {
        mountA11y();
        mountTouristBadge();
        mountCurrencySelect();
        mountQuickContacts();
        fixSocialIcons();
        mountPrivacy();
        mountAccountButton();
        loadRates();
        renderTourGrids();
        loadPageTexts();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();