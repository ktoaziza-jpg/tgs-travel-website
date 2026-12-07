// account-page.js — регистрация, вход и личный кабинет клиента (account.html)
(function () {
    const esc = (s) => TGS.esc(s);
    const root = document.getElementById("account-root");
    const field = "w-full bg-white border border-teal-900/15 px-4 py-3 text-sm text-teal-900 placeholder-teal-900/40 focus:border-gold";
    const label = (key) => '<span class="block text-xs font-bold tracking-wider uppercase text-teal-900/60 mb-1.5" data-i18n="' + key + '"></span>';
    const btnMain = "w-full bg-teal-900 text-cream py-3.5 font-medium tracking-wide hover:bg-gold transition duration-300 disabled:opacity-60";
    let db;

    function safeNext() {
        const n = new URLSearchParams(location.search).get("next") || "";
        return /^[a-z0-9\-]+\.html(\?[^\s:]*)?$/i.test(n) ? n : "";
    }
    function status(el, kind, key, extra) {
        el.className = "text-sm px-4 py-3 mt-4 " + (kind === "ok"
            ? "text-emerald-800 bg-emerald-50 border border-emerald-200"
            : "text-red-700 bg-red-50 border border-red-200");
        el.textContent = (key ? TGS.t(key) : "") + (extra ? " " + extra : "");
    }
    function done() { TGS.applyLang(); TGS.refreshUi(); }

    // ── Вход / регистрация ──
    function renderAuth(tab) {
        tab = tab || "login";
        const tabBtn = (t, key) => '<button type="button" data-tab="' + t + '" class="flex-1 py-4 text-sm font-medium tracking-wide border-b-2 transition ' +
            (tab === t ? "border-gold text-teal-900" : "border-transparent text-teal-900/50 hover:text-teal-900") + '" data-i18n="' + key + '"></button>';
        let form;
        if (tab === "login") {
            form = '<form id="auth-form" class="space-y-5">' +
                '<label class="block">' + label("acc_email") + '<input type="email" name="email" required autocomplete="email" class="' + field + '"></label>' +
                '<label class="block">' + label("acc_password") + '<input type="password" name="password" required autocomplete="current-password" class="' + field + '"></label>' +
                '<button type="submit" class="' + btnMain + '" data-i18n="acc_login_btn"></button>' +
                '<button type="button" id="forgot-btn" class="block mx-auto text-sm text-teal-500 hover:text-gold" data-i18n="acc_forgot"></button>' +
                '<div id="auth-status"></div></form>';
        } else {
            form = '<form id="auth-form" class="space-y-5">' +
                '<label class="block">' + label("acc_name") + '<input type="text" name="full_name" required autocomplete="name" class="' + field + '"></label>' +
                '<label class="block">' + label("acc_phone") + '<input type="tel" name="phone" required autocomplete="tel" placeholder="+998 ..." class="' + field + '"></label>' +
                '<label class="block">' + label("acc_telegram") + '<input type="text" name="telegram" placeholder="@username" class="' + field + '"></label>' +
                '<label class="block">' + label("acc_email") + '<input type="email" name="email" required autocomplete="email" class="' + field + '"></label>' +
                '<label class="block">' + label("acc_password") + '<input type="password" name="password" required minlength="6" autocomplete="new-password" class="' + field + '"></label>' +
                '<label class="flex items-start gap-3 text-sm text-teal-900/80 cursor-pointer"><input type="checkbox" name="consent" required class="mt-1 accent-[#FFA62B] flex-shrink-0"><span data-i18n-html="pp_consent_reg"></span></label>' +
                '<button type="submit" class="' + btnMain + '" data-i18n="acc_register_btn"></button>' +
                '<div id="auth-status"></div></form>';
        }
        root.innerHTML =
            '<div class="max-w-md mx-auto bg-white shadow-xl" data-aos="fade-up">' +
            '<div class="flex border-b border-teal-900/10">' + tabBtn("login", "acc_tab_login") + tabBtn("register", "acc_tab_register") + "</div>" +
            '<div class="p-8">' +
            '<div class="flex items-start gap-3 bg-cream p-4 mb-6 text-sm text-teal-900/80"><i data-lucide="gift" class="w-5 h-5 text-gold flex-shrink-0 mt-0.5"></i><span id="acc-promo"></span></div>' +
            form + "</div></div>";
        document.getElementById("acc-promo").setAttribute("data-i18n", "acc_promo");
        texts();
        root.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => renderAuth(b.getAttribute("data-tab"))));
        const f = document.getElementById("auth-form");
        const st = document.getElementById("auth-status");
        f.addEventListener("submit", async (e) => {
            e.preventDefault();
            const btn = f.querySelector('button[type="submit"]');
            btn.disabled = true;
            if (tab === "login") {
                const { error } = await db.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value });
                btn.disabled = false;
                if (error) return status(st, "err", "acc_login_error");
                const next = safeNext();
                if (next) location.href = next; else renderCabinet();
            } else {
                const { data, error } = await db.auth.signUp({
                    email: f.email.value.trim(),
                    password: f.password.value,
                    options: {
                        emailRedirectTo: location.origin + location.pathname,
                        data: { full_name: f.full_name.value.trim(), phone: f.phone.value.trim(), telegram: f.telegram.value.trim(), lang: window.tgsLang || "en", privacy_consent_at: new Date().toISOString() }
                    }
                });
                btn.disabled = false;
                if (error) return status(st, "err", "acc_register_error", error.message);
                if (data && data.session) renderCabinet();
                else { status(st, "ok", "acc_check_email"); f.querySelectorAll("input").forEach((i) => (i.disabled = true)); btn.classList.add("hidden"); }
            }
        });
        const forgot = document.getElementById("forgot-btn");
        if (forgot) forgot.addEventListener("click", async () => {
            const email = f.email.value.trim();
            if (!email) return status(st, "err", "acc_enter_email");
            await db.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
            status(st, "ok", "acc_reset_sent");
        });
        done();
    }

    function renderNewPassword() {
        root.innerHTML = '<div class="max-w-md mx-auto bg-white shadow-xl p-8">' +
            '<h2 class="font-serif text-2xl font-bold mb-6" data-i18n="acc_new_password"></h2>' +
            '<form id="np-form" class="space-y-5"><label class="block">' + label("acc_password") +
            '<input type="password" name="password" required minlength="6" autocomplete="new-password" class="' + field + '"></label>' +
            '<button type="submit" class="' + btnMain + '" data-i18n="acc_save"></button><div id="np-status"></div></form></div>';
        texts();
        const f = document.getElementById("np-form");
        f.addEventListener("submit", async (e) => {
            e.preventDefault();
            const { error } = await db.auth.updateUser({ password: f.password.value });
            if (error) return status(document.getElementById("np-status"), "err", "acc_register_error", error.message);
            renderCabinet();
        });
        done();
    }

    // ── Личный кабинет ──
    const STATUS_CLS = {
        new: "bg-teal-300/30 text-teal-900", confirmed: "bg-gold/20 text-teal-900",
        paid: "bg-emerald-100 text-emerald-800", cancelled: "bg-red-50 text-red-700"
    };
    function fmtDate(d) {
        if (!d) return "—";
        try { return new Date(d).toLocaleDateString(window.tgsLang || "en", { year: "numeric", month: "short", day: "numeric" }); } catch (e) { return d; }
    }

    // Язык клиента сохраняем в аккаунте — на нём приходят письма (сброс пароля и т.п.)
    function syncLang(user) {
        const l = window.tgsLang || "en";
        if (user && (user.user_metadata || {}).lang !== l) db.auth.updateUser({ data: { lang: l } }).then((r) => { if (r.data && r.data.user) user.user_metadata = r.data.user.user_metadata; });
    }
    window.addEventListener("languageChanged", async () => {
        if (!db) return;
        const { data } = await db.auth.getSession();
        if (data && data.session) syncLang(data.session.user);
    });
    async function renderCabinet() {
        const { data: s } = await db.auth.getSession();
        if (!s || !s.session) return renderAuth("login");
        const uid = s.session.user.id;        syncLang(s.session.user);
        const [{ data: p }, { data: bookings }, { data: tx }] = await Promise.all([
            db.from("profiles").select("*").eq("id", uid).maybeSingle(),
            db.from("bookings").select("*").eq("user_id", uid).order("created_at", { ascending: false }),
            db.from("bonus_transactions").select("*").eq("user_id", uid).order("created_at", { ascending: false }).limit(30)
        ]);
        const prof = p || {};
        const pct = TGS.cashbackPercent();

        const bookingRows = (bookings || []).map((b) =>
            '<div class="border-b border-teal-900/10 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">' +
            '<div class="flex-1"><div class="font-serif text-lg font-bold text-teal-900">' + esc(b.tour_title || "—") + "</div>" +
            '<div class="text-xs text-teal-900/60">' + fmtDate(b.travel_date) + " · " + b.people + ' <span data-i18n="acc_pers"></span></div></div>' +
            '<div class="text-sm text-right"><div class="font-medium">' + TGS.money(b.total_price - b.bonus_used) + "</div>" +
            (b.bonus_used > 0 ? '<div class="text-xs text-teal-900/50">−' + TGS.money(b.bonus_used) + ' <span data-i18n="acc_bonus_word"></span></div>' : "") +
            (b.cashback_amount > 0 ? '<div class="text-xs text-emerald-700">+' + TGS.money(b.cashback_amount) + ' <span data-i18n="acc_cashback_word"></span></div>' : "") + "</div>" +
            '<span class="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full self-start sm:self-center ' + (STATUS_CLS[b.status] || "") + '" data-i18n="acc_st_' + b.status + '"></span>' +
            "</div>").join("");

        const txRows = (tx || []).map((t) =>
            '<div class="flex justify-between text-sm py-2 border-b border-teal-900/5"><span class="text-teal-900/70">' + fmtDate(t.created_at) + " · " + esc(t.note || "") + "</span>" +
            '<span class="font-medium ' + (t.amount >= 0 ? "text-emerald-700" : "text-red-700") + '">' + (t.amount >= 0 ? "+" : "−") + TGS.money(Math.abs(t.amount)) + "</span></div>").join("");

        root.innerHTML =
            '<div class="max-w-5xl mx-auto">' +
            '<div class="flex flex-wrap justify-between items-end gap-4 mb-10" data-aos="fade-up">' +
            '<div><div class="text-xs font-bold tracking-widest text-gold uppercase mb-2" data-i18n="nav_account"></div>' +
            '<h1 class="font-serif text-4xl md:text-5xl font-bold text-teal-900"><span data-i18n="acc_hello"></span>, ' + esc(prof.full_name || s.session.user.email) + "</h1></div>" +
            '<div class="flex gap-3">' + (prof.is_admin ? '<a href="admin.html" class="px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-cream transition text-sm font-medium">Админ-панель</a>' : "") +
            '<button id="logout-btn" class="px-5 py-2.5 border border-teal-900/30 text-teal-900 hover:bg-teal-900 hover:text-cream transition text-sm font-medium" data-i18n="acc_logout"></button></div></div>' +

            '<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">' +
            // Баланс
            '<div class="bg-teal-900 text-cream p-8 shadow-xl" data-aos="fade-up">' +
            '<i data-lucide="wallet" class="w-8 h-8 text-gold mb-4"></i>' +
            '<div class="text-xs font-bold tracking-widest uppercase text-cream/60 mb-1" data-i18n="acc_balance"></div>' +
            '<div class="font-serif text-5xl font-bold text-gold mb-4">' + TGS.money(prof.bonus_balance) + "</div>" +
            '<p class="text-sm text-cream/70 font-light" id="acc-how"></p></div>' +
            // Бронирования
            '<div class="lg:col-span-2 bg-white p-8 shadow-sm" data-aos="fade-up" data-aos-delay="100">' +
            '<h2 class="font-serif text-2xl font-bold text-teal-900 mb-2" data-i18n="acc_my_tours"></h2>' +
            (bookingRows || '<p class="text-sm text-teal-900/60 py-6" data-i18n="acc_no_tours"></p>') +
            '<a href="uzbekistan-tours.html" class="inline-block mt-6 bg-gold text-cream px-6 py-3 text-sm font-medium hover:bg-teal-900 transition" data-i18n="acc_choose_tour"></a>' +
            "</div></div>" +

            '<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">' +
            // Профиль
            '<form id="profile-form" class="bg-white p-8 shadow-sm space-y-5" data-aos="fade-up">' +
            '<h2 class="font-serif text-2xl font-bold text-teal-900" data-i18n="acc_profile"></h2>' +
            '<label class="block">' + label("acc_name") + '<input name="full_name" value="' + esc(prof.full_name) + '" class="' + field + '"></label>' +
            '<label class="block">' + label("acc_phone") + '<input name="phone" value="' + esc(prof.phone) + '" class="' + field + '"></label>' +
            '<label class="block">' + label("acc_telegram") + '<input name="telegram" value="' + esc(prof.telegram) + '" class="' + field + '"></label>' +
            '<label class="block">' + label("acc_email") + '<input value="' + esc(prof.email || s.session.user.email) + '" disabled class="' + field + ' opacity-60"></label>' +
            '<button type="submit" class="' + btnMain + '" data-i18n="acc_save"></button><div id="profile-status"></div></form>' +
            // История бонусов
            '<div class="bg-white p-8 shadow-sm" data-aos="fade-up" data-aos-delay="100">' +
            '<h2 class="font-serif text-2xl font-bold text-teal-900 mb-4" data-i18n="acc_history"></h2>' +
            (txRows || '<p class="text-sm text-teal-900/60" data-i18n="acc_no_history"></p>') + "</div>" +
            "</div></div>";

        document.getElementById("acc-how").setAttribute("data-i18n", "acc_how");
        texts({ p: pct });
        document.getElementById("logout-btn").addEventListener("click", async () => { await db.auth.signOut(); renderAuth("login"); });
        const pf = document.getElementById("profile-form");
        pf.addEventListener("submit", async (e) => {
            e.preventDefault();
            const { error } = await db.from("profiles").update({
                full_name: pf.full_name.value.trim(), phone: pf.phone.value.trim(), telegram: pf.telegram.value.trim()
            }).eq("id", uid);
            status(document.getElementById("profile-status"), error ? "err" : "ok", error ? "acc_register_error" : "acc_saved");
        });
        done();
    }

    // Подставить {p} в текстах с процентом
    function texts(vars) {
        const pct = (vars && vars.p) || TGS.cashbackPercent();
        TGS.registerTexts({
            acc_promo: (l) => (window.PAGE_TRANSLATIONS[l].acc_promo_tpl || window.PAGE_TRANSLATIONS.en.acc_promo_tpl).split("{p}").join(pct),
            acc_how: (l) => (window.PAGE_TRANSLATIONS[l].acc_how_tpl || window.PAGE_TRANSLATIONS.en.acc_how_tpl).split("{p}").join(pct)
        });
    }

    (async function () {
        db = await TGS.ready;
        if (!db) {
            root.innerHTML = '<p class="text-center text-teal-900/60">Сервис временно недоступен / Service temporarily unavailable.</p>';
            return;
        }
        db.auth.onAuthStateChange((event) => { if (event === "PASSWORD_RECOVERY") renderNewPassword(); });
        const { data } = await db.auth.getSession();
        if (location.hash.indexOf("type=recovery") !== -1) return renderNewPassword();
        if (data && data.session) renderCabinet(); else renderAuth(new URLSearchParams(location.search).get("tab") || "login");
    })();
})();
