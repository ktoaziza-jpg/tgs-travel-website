// lang.js — Языковой модуль (EN, RU, FR, DE, TR) + Тревел-консьерж + Отправка заявок + Favicon

// ── Читаемость: мелкий и бледный текст чуть крупнее и контрастнее на всех страницах ──
// (заголовки, меню и кнопки не трогаем; элементы с адаптивным размером вроде md:text-base — тоже)
(function () {
    if (document.getElementById("tgs-readability")) return;
    const st = document.createElement("style");
    st.id = "tgs-readability";
    const area = ":is(main, section, footer, article, aside)";
    const fixed = ':not([class*=":text-"])';
    const noHover = ':not([class*="hover:text"])';
    const c = (cls, rgba) => "." + cls.replace("/", "\\/") + noHover + "{color:" + rgba + "!important}";
    st.textContent = [
        area + " .text-xs" + fixed + ":not(.uppercase){font-size:13px!important;line-height:1.5!important}",
        area + " .text-sm" + fixed + "{font-size:15px!important;line-height:1.6!important}",
        ".font-light{font-weight:400!important}",
        c("text-teal-900/40", "rgba(22,105,122,.62)"),
        c("text-teal-900/50", "rgba(22,105,122,.72)"),
        c("text-teal-900/60", "rgba(22,105,122,.8)"),
        c("text-teal-900/70", "rgba(22,105,122,.86)"),
        c("text-teal-900/75", "rgba(22,105,122,.9)"),
        c("text-teal-900/80", "rgba(22,105,122,.92)"),
        c("text-cream/40", "rgba(237,231,227,.62)"),
        c("text-cream/50", "rgba(237,231,227,.72)"),
        c("text-cream/60", "rgba(237,231,227,.8)"),
        c("text-cream/70", "rgba(237,231,227,.86)"),
        c("text-cream/80", "rgba(237,231,227,.92)")
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
})();

window.TGS_COMMON_TRANSLATIONS = {
    en: {
        nav_home: "Home",
        nav_destinations: "Destinations",
        nav_tours: "Tours",
        nav_about: "About",
        nav_contacts: "Contacts", nav_blog: "Blog",
        nav_quote: "Get a Quote",

        country_uzbekistan: "Uzbekistan",
        country_kazakhstan: "Kazakhstan",
        country_kyrgyzstan: "Kyrgyzstan",
        country_tajikistan: "Tajikistan",
        country_turkmenistan: "Turkmenistan",
        country_turkey: "Turkey",
        country_azerbaijan: "Azerbaijan",
        country_georgia: "Georgia",
        country_armenia: "Armenia",

        tours_uzbekistan: "Uzbekistan tours",
        tours_central_asia: "Central Asia tours",
        tours_worldwide: "Worldwide tours",

        about_us: "About Us",
        about_uzbekistan: "About Uzbekistan", nav_partners: "For Tour Operators",

        footer_desc: "TGS Travel is a travel expert providing 5-star group & private tours in Europe and Asia. We sell not tours but emotions.",
        footer_nav: "Navigation",
        footer_budget_tours: "Budget Tours",
        footer_uzbekistan_tours: "Uzbekistan Tours",
        footer_popular: "Popular Tours",
        footer_tour_orient: "Orient Journey",
        footer_tour_silk: "Echoes of the Silk Road",
        footer_tour_3stan: "3Stan Tour",
        footer_tour_minarets: "Majestic Minarets Tour",
        footer_hours: "Working Hours",
        footer_contacts_hours: "Contacts & Hours",
        footer_mon_fri: "Monday - Friday: 10 AM - 6 PM",
        footer_sat: "Saturday – Sunday: online only",
        footer_rights: "© 2026 TGS Travel. All rights reserved.",

        map_tap_explore: "Tap to explore →",

        concierge_btn: "Ask an Expert",
        concierge_title: "TGS Travel Concierge",
        concierge_sub: "We usually reply within 5 minutes",
        concierge_name: "Your Name",
        concierge_contact: "Email or Phone",
        concierge_msg: "Where would you like to travel?",
        concierge_send: "Send to Email",
        concierge_or: "Or reach us instantly:",
        form_sending: "Sending...",
        form_success: "Thank you! Your request has been sent. Our expert will contact you shortly.",
        form_error: "Something went wrong. Please try again or message us on Telegram."
    },
    ru: {
        nav_home: "Главная",
        nav_destinations: "Направления",
        nav_tours: "Туры",
        nav_about: "О нас",
        nav_contacts: "Контакты", nav_blog: "Блог",
        nav_quote: "Получить расчёт",

        country_uzbekistan: "Узбекистан",
        country_kazakhstan: "Казахстан",
        country_kyrgyzstan: "Кыргызстан",
        country_tajikistan: "Таджикистан",
        country_turkmenistan: "Туркменистан",
        country_turkey: "Турция",
        country_azerbaijan: "Азербайджан",
        country_georgia: "Грузия",
        country_armenia: "Армения",

        tours_uzbekistan: "Туры по Узбекистану",
        tours_central_asia: "Туры по Центральной Азии",
        tours_worldwide: "Туры по всему миру",

        about_us: "О компании",
        about_uzbekistan: "Об Узбекистане", nav_partners: "Для туроператоров",

        footer_desc: "TGS Travel — эксперт по организации 5-звёздочных групповых и индивидуальных туров по Европе и Азии. Мы продаём не туры, а эмоции.",
        footer_nav: "Навигация",
        footer_budget_tours: "Доступные туры",
        footer_uzbekistan_tours: "Туры по Узбекистану",
        footer_popular: "Популярные туры",
        footer_tour_orient: "Путешествие на Восток",
        footer_tour_silk: "Эхо Шёлкового пути",
        footer_tour_3stan: "Тур «3 Стана»",
        footer_tour_minarets: "Тур «Величественные минареты»",
        footer_hours: "Часы работы",
        footer_contacts_hours: "Контакты и часы работы",
        footer_mon_fri: "Понедельник – Пятница: 10:00 – 18:00",
        footer_sat: "Суббота – Воскресенье: только онлайн",
        footer_rights: "© 2026 TGS Travel. Все права защищены.",

        map_tap_explore: "Нажмите, чтобы открыть →",

        concierge_btn: "Спросить эксперта",
        concierge_title: "Тревел-консьерж TGS",
        concierge_sub: "Обычно отвечаем в течение 5 минут",
        concierge_name: "Ваше имя",
        concierge_contact: "Email или телефон",
        concierge_msg: "Куда вы мечтаете поехать?",
        concierge_send: "Отправить заявку",
        concierge_or: "Или свяжитесь мгновенно:",
        form_sending: "Отправка...",
        form_success: "Спасибо! Заявка отправлена. Наш специалист скоро с вами свяжется.",
        form_error: "Произошла ошибка. Попробуйте ещё раз или напишите нам в Telegram."
    },
    fr: {
        nav_home: "Accueil",
        nav_destinations: "Destinations",
        nav_tours: "Circuits",
        nav_about: "À propos",
        nav_contacts: "Contact", nav_blog: "Blog",
        nav_quote: "Demander un devis",

        country_uzbekistan: "Ouzbékistan",
        country_kazakhstan: "Kazakhstan",
        country_kyrgyzstan: "Kirghizistan",
        country_tajikistan: "Tadjikistan",
        country_turkmenistan: "Turkménistan",
        country_turkey: "Turquie",
        country_azerbaijan: "Azerbaïdjan",
        country_georgia: "Géorgie",
        country_armenia: "Arménie",

        tours_uzbekistan: "Circuits en Ouzbékistan",
        tours_central_asia: "Circuits en Asie centrale",
        tours_worldwide: "Circuits dans le monde",

        about_us: "Qui sommes-nous",
        about_uzbekistan: "Découvrir l'Ouzbékistan", nav_partners: "Pour les tour-opérateurs",

        footer_desc: "TGS Travel est un expert du voyage proposant des circuits privés et en groupe 5 étoiles en Europe et en Asie. Nous ne vendons pas des voyages, mais des émotions.",
        footer_nav: "Navigation",
        footer_budget_tours: "Circuits économiques",
        footer_uzbekistan_tours: "Circuits en Ouzbékistan",
        footer_popular: "Circuits populaires",
        footer_tour_orient: "Voyage en Orient",
        footer_tour_silk: "Échos de la Route de la Soie",
        footer_tour_3stan: "Circuit 3Stan",
        footer_tour_minarets: "Circuit Minarets Majestueux",
        footer_hours: "Horaires d'ouverture",
        footer_contacts_hours: "Contact & Horaires",
        footer_mon_fri: "Lundi – Vendredi : 10h00 – 18h00",
        footer_sat: "Samedi – Dimanche : en ligne uniquement",
        footer_rights: "© 2026 TGS Travel. Tous droits réservés.",

        map_tap_explore: "Cliquer pour explorer →",

        concierge_btn: "Parler à un expert",
        concierge_title: "Conciergerie TGS Travel",
        concierge_sub: "Réponse habituelle en 5 minutes",
        concierge_name: "Votre nom",
        concierge_contact: "E-mail ou téléphone",
        concierge_msg: "Où souhaitez-vous voyager ?",
        concierge_send: "Envoyer la demande",
        concierge_or: "Ou contactez-nous directement :",
        form_sending: "Envoi en cours...",
        form_success: "Merci ! Votre demande a bien été envoyée. Notre conseiller vous contactera rapidement.",
        form_error: "Une erreur est survenue. Veuillez réessayer ou nous écrire sur Telegram."
    },
    de: {
        nav_home: "Startseite",
        nav_destinations: "Reiseziele",
        nav_tours: "Touren",
        nav_about: "Über uns",
        nav_contacts: "Kontakt", nav_blog: "Blog",
        nav_quote: "Angebot anfordern",

        country_uzbekistan: "Usbekistan",
        country_kazakhstan: "Kasachstan",
        country_kyrgyzstan: "Kirgisistan",
        country_tajikistan: "Tadschikistan",
        country_turkmenistan: "Turkmenistan",
        country_turkey: "Türkei",
        country_azerbaijan: "Aserbaidschan",
        country_georgia: "Georgien",
        country_armenia: "Armenien",

        tours_uzbekistan: "Usbekistan-Touren",
        tours_central_asia: "Zentralasien-Touren",
        tours_worldwide: "Weltweite Touren",

        about_us: "Über uns",
        about_uzbekistan: "Über Usbekistan", nav_partners: "Für Reiseveranstalter",

        footer_desc: "TGS Travel ist Ihr Reiseexperte für erstklassige 5-Sterne-Gruppen- und Privatreisen in Europa und Asien. Wir verkaufen keine Reisen, sondern Emotionen.",
        footer_nav: "Navigation",
        footer_budget_tours: "Preiswerte Touren",
        footer_uzbekistan_tours: "Usbekistan-Touren",
        footer_popular: "Beliebte Touren",
        footer_tour_orient: "Orient-Reise",
        footer_tour_silk: "Echo der Seidenstraße",
        footer_tour_3stan: "3Stan-Tour",
        footer_tour_minarets: "Majestätische Minarette Tour",
        footer_hours: "Öffnungszeiten",
        footer_contacts_hours: "Kontakt & Öffnungszeiten",
        footer_mon_fri: "Montag – Freitag: 10:00 – 18:00 Uhr",
        footer_sat: "Samstag – Sonntag: nur online",
        footer_rights: "© 2026 TGS Travel. Alle Rechte vorbehalten.",

        map_tap_explore: "Zum Entdecken klicken →",

        concierge_btn: "Experten fragen",
        concierge_title: "TGS Travel Concierge",
        concierge_sub: "Antwort meist innerhalb von 5 Minuten",
        concierge_name: "Ihr Name",
        concierge_contact: "E-Mail oder Telefon",
        concierge_msg: "Wohin möchten Sie reisen?",
        concierge_send: "Anfrage senden",
        concierge_or: "Oder direkt erreichen:",
        form_sending: "Wird gesendet...",
        form_success: "Vielen Dank! Ihre Anfrage wurde gesendet. Unser Experte meldet sich in Kürze.",
        form_error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie uns bei Telegram."
    },
    tr: {
        nav_home: "Ana Sayfa",
        nav_destinations: "Destinasyonlar",
        nav_tours: "Turlar",
        nav_about: "Hakkımızda",
        nav_contacts: "İletişim", nav_blog: "Blog",
        nav_quote: "Teklif Al",

        country_uzbekistan: "Özbekistan",
        country_kazakhstan: "Kazakistan",
        country_kyrgyzstan: "Kırgızistan",
        country_tajikistan: "Tacikistan",
        country_turkmenistan: "Türkmenistan",
        country_turkey: "Türkiye",
        country_azerbaijan: "Azerbaycan",
        country_georgia: "Gürcistan",
        country_armenia: "Ermenistan",

        tours_uzbekistan: "Özbekistan Turları",
        tours_central_asia: "Orta Asya Turları",
        tours_worldwide: "Dünya Turları",

        about_us: "Biz Kimiz",
        about_uzbekistan: "Özbekistan Hakkında", nav_partners: "Tur Operatörleri İçin",

        footer_desc: "TGS Travel, Avrupa ve Asya'da 5 yıldızlı grup ve özel turlar sunan bir seyahat uzmanıdır. Biz tur değil, unutulmaz duygular sunuyoruz.",
        footer_nav: "Menü",
        footer_budget_tours: "Ekonomik Turlar",
        footer_uzbekistan_tours: "Özbekistan Turları",
        footer_popular: "Popüler Turlar",
        footer_tour_orient: "Doğu Yolculuğu",
        footer_tour_silk: "İpek Yolu'nun Yankıları",
        footer_tour_3stan: "3Stan Turu",
        footer_tour_minarets: "Görkemli Minareler Turu",
        footer_hours: "Çalışma Saatleri",
        footer_contacts_hours: "İletişim ve Saatler",
        footer_mon_fri: "Pazartesi – Cuma: 10:00 – 18:00",
        footer_sat: "Cumartesi – Pazar: yalnızca çevrimiçi",
        footer_rights: "© 2026 TGS Travel. Tüm hakları saklıdır.",

        map_tap_explore: "Keşfetmek için tıklayın →",

        concierge_btn: "Uzmana Sor",
        concierge_title: "TGS Travel Concierge",
        concierge_sub: "Genellikle 5 dakika içinde yanıt veriyoruz",
        concierge_name: "Adınız Soyadınız",
        concierge_contact: "E-posta veya Telefon",
        concierge_msg: "Nereye seyahat etmek istersiniz?",
        concierge_send: "E-posta ile Gönder",
        concierge_or: "Veya anında ulaşın:",
        form_sending: "Gönderiliyor...",
        form_success: "Teşekkürler! Talebiniz iletildi. Seyahat uzmanımız en kısa sürede sizinle iletişime geçecektir.",
        form_error: "Bir hata oluştu. Lütfen tekrar deneyin veya Telegram'dan bize yazın."
    }
};

(function () {
    // ── Короткий адрес в строке браузера: /about.html → /about, /index.html → / ──
    (function () {
        const p = location.pathname;
        if (/\.html$/.test(p) && !/\/admin\.html$/.test(p) && window.history && history.replaceState) {
            const clean = p.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
            history.replaceState(history.state, "", clean + location.search + location.hash);
        }
    })();
    const SUPPORTED = ["en", "ru", "fr", "de", "tr"];
    const TARGET_EMAIL = "info@tgstraveluz.com";

    // ── FAVICON (ЛОГОТИП ВО ВКЛАДКЕ БРАУЗЕРА) ──
    function mountFavicon() {
        if (document.querySelector('link[rel*="icon"]')) return;
        const link = document.createElement("link");
        link.rel = "icon";
        link.type = "image/png";
        link.href = "tgslogo.png";
        document.head.appendChild(link);
    }
    mountFavicon();

    function getSavedLang() {
        const urlParam = new URLSearchParams(window.location.search).get("lang");
        if (urlParam && SUPPORTED.includes(urlParam)) {
            localStorage.setItem("tgs_lang", urlParam);
            return urlParam;
        }
        const saved = localStorage.getItem("tgs_lang");
        return SUPPORTED.includes(saved) ? saved : "en";
    }

    window.tgsLang = getSavedLang();

    window.tgsTranslate = function (key, lang) {
        const l = lang || window.tgsLang || "en";
        const pageDict = (window.PAGE_TRANSLATIONS && window.PAGE_TRANSLATIONS[l]) || {};
        const commonDict = window.TGS_COMMON_TRANSLATIONS[l] || {};
        const fallbackPage = (window.PAGE_TRANSLATIONS && window.PAGE_TRANSLATIONS.en) || {};
        const fallbackCommon = window.TGS_COMMON_TRANSLATIONS.en || {};

        if (pageDict[key] !== undefined) return pageDict[key];
        if (commonDict[key] !== undefined) return commonDict[key];
        if (fallbackPage[key] !== undefined) return fallbackPage[key];
        if (fallbackCommon[key] !== undefined) return fallbackCommon[key];
        return null;
    };

    window.setLanguage = function (lang) {
        if (!SUPPORTED.includes(lang)) lang = "en";
        window.tgsLang = lang;
        localStorage.setItem("tgs_lang", lang);
        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const val = window.tgsTranslate(el.getAttribute("data-i18n"), lang);
            if (val !== null) el.textContent = val;
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const val = window.tgsTranslate(el.getAttribute("data-i18n-html"), lang);
            if (val !== null) el.innerHTML = val;
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const val = window.tgsTranslate(el.getAttribute("data-i18n-placeholder"), lang);
            if (val !== null) el.setAttribute("placeholder", val);
        });

        const pageTitle = window.tgsTranslate("page_title", lang);
        if (pageTitle) document.title = pageTitle;

        document.querySelectorAll(".current-lang-label").forEach((el) => {
            el.textContent = lang.toUpperCase();
        });

        document.querySelectorAll("[data-lang-option]").forEach((btn) => {
            const isActive = btn.getAttribute("data-lang-option") === lang;
            btn.classList.toggle("text-gold", isActive);
            btn.classList.toggle("font-bold", isActive);
            btn.classList.toggle("bg-cream/60", isActive);
        });

        document.querySelectorAll(".lang-dropdown-list").forEach((menu) => {
            menu.classList.add("hidden");
        });

        window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
    };

    // ── УНИВЕРСАЛЬНАЯ ОТПРАВКА ФОРМ НА info@tgstraveluz.com ──
    function attachEmailHandler(form) {
        if (!form || form.dataset.tgsBound) return;
        form.dataset.tgsBound = "true";

        form.addEventListener("submit", async function (e) {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"]');
            let statusEl = form.querySelector(".tgs-form-status");
            if (!statusEl) {
                statusEl = document.createElement("div");
                statusEl.className = "tgs-form-status text-sm mt-3 font-medium";
                form.appendChild(statusEl);
            }

            const originalText = submitBtn ? submitBtn.textContent : "";
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = window.tgsTranslate("form_sending") || "Sending...";
            }
            statusEl.textContent = "";

            const formData = new FormData(form);
            const payload = {};
            formData.forEach((value, key) => {
                payload[key] = value;
            });
            payload["_subject"] = "New TGS Travel Request (" + document.title + ")";
            payload["_template"] = "table";
            payload["_captcha"] = "false";
            payload["Page"] = window.location.href;
            payload["Language"] = (window.tgsLang || "en").toUpperCase();

            try {
                const res = await fetch("https://formsubmit.co/ajax/" + TARGET_EMAIL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                });
                const data = await res.json();

                if (res.ok && (data.success === "true" || data.success === true)) {
                    statusEl.className = "tgs-form-status text-sm mt-3 font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3";
                    statusEl.textContent = window.tgsTranslate("form_success");
                    form.reset();
                } else if (data && data.message && data.message.toLowerCase().includes("activation")) {
                    statusEl.className = "tgs-form-status text-sm mt-3 font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3";
                    statusEl.textContent = "Almost done! Check info@tgstraveluz.com and click 'Activate Form' (one-time setup).";
                } else {
                    throw new Error((data && data.message) || "Submit error");
                }
            } catch (err) {
                statusEl.className = "tgs-form-status text-sm mt-3 font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3";
                statusEl.textContent = window.tgsTranslate("form_error");
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    }

    // ── ПЛАВАЮЩИЙ ВИДЖЕТ «ТРЕВЕЛ-КОНСЬЕРЖ» ──
    function mountConciergeWidget() {
        if (document.getElementById("tgs-concierge-root")) return;

        const root = document.createElement("div");
        root.id = "tgs-concierge-root";
        root.innerHTML = `
            <div class="fixed bottom-5 right-5 z-[90] font-sans">
                <div id="tgs-concierge-panel" class="hidden mb-3 w-[320px] sm:w-[350px] bg-white rounded-2xl shadow-2xl border border-teal-900/15 overflow-hidden">
                    <div class="bg-teal-900 text-cream px-5 py-4 flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="relative w-10 h-10 rounded-full bg-gold text-teal-900 font-serif font-bold flex items-center justify-center text-sm shadow">
                                TGS
                                <span class="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-teal-900 rounded-full"></span>
                            </div>
                            <div>
                                <div class="font-serif font-bold text-base leading-tight" data-i18n="concierge_title">TGS Travel Concierge</div>
                                <div class="text-xs text-cream/75" data-i18n="concierge_sub">We usually reply within 5 minutes</div>
                            </div>
                        </div>
                        <button type="button" id="tgs-concierge-close" class="text-cream/70 hover:text-gold transition text-xl leading-none px-1">×</button>
                    </div>

                    <div class="p-5 bg-cream/40">
                        <form data-tgs-form="true" class="space-y-3">
                            <input type="text" name="Name" required data-i18n-placeholder="concierge_name" placeholder="Your Name"
                                class="w-full bg-white border border-teal-900/15 rounded-lg px-3.5 py-2.5 text-sm text-teal-900 placeholder-teal-900/40 focus:border-gold">
                            <input type="text" name="Contact" required data-i18n-placeholder="concierge_contact" placeholder="Email or Phone"
                                class="w-full bg-white border border-teal-900/15 rounded-lg px-3.5 py-2.5 text-sm text-teal-900 placeholder-teal-900/40 focus:border-gold">
                            <textarea name="Message" rows="2" required data-i18n-placeholder="concierge_msg" placeholder="Where would you like to travel?"
                                class="w-full bg-white border border-teal-900/15 rounded-lg px-3.5 py-2.5 text-sm text-teal-900 placeholder-teal-900/40 focus:border-gold resize-none"></textarea>
                            <button type="submit" data-i18n="concierge_send"
                                class="w-full bg-teal-900 text-cream py-2.5 rounded-lg text-sm font-medium hover:bg-gold hover:text-teal-900 transition duration-300 shadow">
                                Send to Email
                            </button>
                        </form>

                        <div class="mt-4 pt-3 border-t border-teal-900/10">
                            <div class="text-[11px] uppercase tracking-wider text-teal-900/50 font-semibold mb-2.5 text-center" data-i18n="concierge_or">Or reach us instantly:</div>
                            <div class="grid grid-cols-3 gap-2 text-xs font-medium">
                                <a href="https://t.me/tgs_travel" target="_blank" class="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white border border-teal-900/10 text-teal-900 hover:border-gold hover:text-gold transition">
                                    <span>Telegram</span>
                                </a>
                                <a href="https://wa.me/998931815191" target="_blank" class="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white border border-teal-900/10 text-teal-900 hover:border-gold hover:text-gold transition">
                                    <span>WhatsApp</span>
                                </a>
                                <a href="tel:+998931849144" class="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white border border-teal-900/10 text-teal-900 hover:border-gold hover:text-gold transition">
                                    <span>+998 93</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <button type="button" id="tgs-concierge-toggle"
                    class="ml-auto flex items-center gap-3 bg-teal-900 text-cream pl-4 pr-5 py-3 rounded-full shadow-2xl border border-gold/40 hover:bg-gold hover:text-teal-900 transition duration-300 group">
                    <span class="relative flex h-3 w-3">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-3 w-3 bg-gold group-hover:bg-teal-900"></span>
                    </span>
                    <span class="text-sm font-medium tracking-wide" data-i18n="concierge_btn">Ask an Expert</span>
                </button>
            </div>
        `;
        document.body.appendChild(root);

        const toggleBtn = document.getElementById("tgs-concierge-toggle");
        const closeBtn = document.getElementById("tgs-concierge-close");
        const panel = document.getElementById("tgs-concierge-panel");

        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            panel.classList.toggle("hidden");
        });
        closeBtn.addEventListener("click", () => panel.classList.add("hidden"));
        document.addEventListener("click", (e) => {
            if (!root.contains(e.target)) panel.classList.add("hidden");
        });
    }

    function initAll() {
        document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const wrapper = btn.closest(".lang-switcher");
                const list = wrapper ? wrapper.querySelector(".lang-dropdown-list") : null;
                document.querySelectorAll(".lang-dropdown-list").forEach((m) => {
                    if (m !== list) m.classList.add("hidden");
                });
                if (list) list.classList.toggle("hidden");
            });
        });

        document.querySelectorAll("[data-lang-option]").forEach((option) => {
            option.addEventListener("click", (e) => {
                e.stopPropagation();
                window.setLanguage(option.getAttribute("data-lang-option"));
            });
        });

        document.addEventListener("click", () => {
            document.querySelectorAll(".lang-dropdown-list").forEach((m) => {
                m.classList.add("hidden");
            });
        });

        mountConciergeWidget();
        document.querySelectorAll("form[data-tgs-form]").forEach(attachEmailHandler);
        window.setLanguage(window.tgsLang);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAll);
    } else {
        initAll();
    }

    // ── База данных: кабинет клиента и туры из админки (js/tgs-core.js) ──
    if (!window.TGS && !document.querySelector('script[src^="js/tgs-core.js"]')) {
        const core = document.createElement("script");
        core.src = "js/tgs-core.js?v=10";
        document.head.appendChild(core);
    }
})();