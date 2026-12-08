// tour-page.js — шаблон страницы тура: tour.html?t=<slug>
// Берёт тур из базы и рисует его в том же оформлении, что и остальные туры.
(function () {
    const esc = (s) => TGS.esc(s);
    const root = document.getElementById("tour-root");
    const texts = {};          // ключ перевода → (lang) => текст
    let tour = null;

    // Значение из языка l с запасным вариантом (en → ru)
    function val(l, getter) {
        const order = [l, "en", "ru"];
        for (const k of order) {
            const c = tour.content && tour.content[k];
            if (!c) continue;
            try { const v = getter(c); if (v !== undefined && v !== null && v !== "") return v; } catch (e) { /* нет поля */ }
        }
        return "";
    }
    // Зарегистрировать текстовый ключ и вернуть атрибут для элемента
    function tx(key, getter) { texts[key] = (l) => val(l, getter); return 'data-i18n="' + key + '"'; }
    function th(key, fn) { texts[key] = fn; return 'data-i18n-html="' + key + '"'; }
    const ui = (l, k) => ((window.TGS_COMMON_TRANSLATIONS[l] || {})[k]) || window.TGS_COMMON_TRANSLATIONS.en[k] || "";
    const ru = () => (tour.content && (tour.content.ru || tour.content.en)) || {};
    const arr = (x) => (Array.isArray(x) ? x.filter((v) => v !== null && v !== undefined && String(v).trim() !== "") : []);

    function checkList(prefix, getList) {
        return arr(getList(ru())).map((_, i) =>
            '<li class="flex items-start text-sm text-teal-900"><i data-lucide="check-circle" class="w-5 h-5 mr-3 text-gold flex-shrink-0 mt-0.5"></i><span ' +
            tx(prefix + i, (c) => getList(c)[i]) + "></span></li>").join("");
    }

    function column(n, titleKey, pGetter, listGetter, delay) {
        const hasP = !!pGetter(ru());
        const hasL = arr(listGetter(ru())).length > 0;
        if (!hasP && !hasL) return "";
        return '<div data-aos="fade-up" data-aos-delay="' + delay + '">' +
            '<h3 class="font-serif text-2xl font-bold text-teal-900 mb-4" data-i18n="' + titleKey + '"></h3>' +
            (hasP ? '<p class="text-teal-900/70 font-light text-sm mb-6 leading-relaxed" ' + tx("t_w" + n + "_p", pGetter) + "></p>" : "") +
            (hasL ? '<ul class="space-y-3">' + checkList("t_w" + n + "_l", listGetter) + "</ul>" : "") +
            "</div>";
    }

    function infoCard(icon, htmlKey, htmlFn, noteKey, noteGetter, defaultNoteKey) {
        texts[noteKey] = (l) => val(l, noteGetter) || ui(l, defaultNoteKey);
        return '<div class="bg-cream p-8">' +
            '<i data-lucide="' + icon + '" class="w-8 h-8 text-gold mb-4"></i>' +
            '<div class="font-serif text-xl font-bold text-teal-900 mb-2" ' + th(htmlKey, htmlFn) + "></div>" +
            '<p class="text-teal-900/70 font-light text-sm" data-i18n="' + noteKey + '"></p>' +
            "</div>";
    }

    function paragraphs(prefix, getList, from, to) {
        return arr(getList(ru())).slice(from, to).map((_, j) => {
            const i = from + j;
            return '<p class="text-teal-900/70 font-light leading-relaxed text-sm" ' + tx(prefix + i, (c) => getList(c)[i]) + "></p>";
        }).join("");
    }

    function render() {
        const r = ru();
        const cover = tour.hero_image || tour.cover_image || tour.main_image || "tgslogo.png";
        const main = tour.main_image || tour.cover_image;
        const gallery = arr(tour.gallery);
        texts.t_title = (l) => val(l, (c) => c.title);
        texts.page_title = (l) => val(l, (c) => c.title) + " | TGS Travel";

        let h = "";

        // HERO
        h += '<section class="relative pt-40 pb-24 flex items-center justify-center overflow-hidden bg-teal-900">' +
            '<div class="absolute inset-0 z-0"><img src="' + esc(cover) + '" alt="" class="w-full h-full object-cover opacity-30"><div class="absolute inset-0 bg-teal-900/60"></div></div>' +
            '<div class="relative z-10 text-center px-6 max-w-3xl">' +
            '<div class="text-xs font-bold tracking-widest text-gold uppercase mb-4" data-aos="fade-up"><a href="/" class="hover:text-cream transition" data-i18n="nav_home">Home</a> > <span data-i18n="t_title"></span></div>' +
            '<h1 class="font-serif text-4xl md:text-6xl text-cream font-bold leading-tight' + (r.subtitle ? " mb-4" : "") + '" data-aos="fade-up" data-aos-delay="100" ' + tx("t_heading", (c) => c.page_heading || c.title) + "></h1>" +
            (r.subtitle ? '<p class="text-cream/85 text-sm md:text-lg font-light" data-aos="fade-up" data-aos-delay="200" ' + tx("t_subtitle", (c) => c.subtitle) + "></p>" : "") +
            "</div></section>";

        // MAIN IMAGE
        if (main) {
            h += '<section class="max-w-5xl mx-auto px-6 -mt-12 relative z-10" data-aos="fade-up"><div class="overflow-hidden h-80 md:h-[28rem] shadow-xl">' +
                '<img src="' + esc(main) + '" alt="" class="w-full h-full object-cover"></div></section>';
        }

        // WHERE / WHO / WHY
        const cols = column(1, "tp_where", (c) => c.where_p, (c) => c.where_list, 100) +
            column(2, "tp_who", (c) => c.who_p, (c) => c.who_list, 200) +
            column(3, "tp_why", (c) => c.why_p, (c) => c.why_list, 300);
        if (cols) h += '<section class="py-20 px-6 max-w-7xl mx-auto"><div class="grid grid-cols-1 md:grid-cols-3 gap-12">' + cols + "</div></section>";

        // JOIN US + INFO CARDS + БРОНИРОВАНИЕ
        const pct = TGS.cashbackPercent();
        let cards = "";
        // Подпись карточки: своя из тура (c.<field>) или стандартная
        const lab = (l, field, uiKey) => esc(val(l, (c) => c[field]) || ui(l, uiKey));
        if (tour.duration_days) cards += infoCard("hourglass", "t_ic1", (l) => '<span class="text-gold">' + tour.duration_days + " " + esc(ui(l, "tp_days")) + "</span> " + lab(l, "duration_label", "tp_duration"), "t_ic1_d", (c) => c.duration_note, "tp_dur_note");
        cards += infoCard("circle-dollar-sign", "t_ic2", (l) => esc(ui(l, "tp_from")) + ' <span class="text-gold">' + TGS.price(tour.price) + "</span> " + lab(l, "price_label", "tp_price_pp"), "t_ic2_d", (c) => c.price_note, "tp_price_note");
        if (tour.group_size) cards += infoCard("users", "t_ic3", (l) => { const pre = val(l, (c) => c.group_prefix); return (pre ? esc(pre) + " " : "") + '<span class="text-gold">' + esc(tour.group_size) + "</span> " + lab(l, "group_label", "tp_people"); }, "t_ic3_d", (c) => c.group_note, "tp_group_note");
        if (tour.discount || r.discount_value) cards += infoCard("tag", "t_ic4", (l) => '<span class="text-gold">' + esc(val(l, (c) => c.discount_value) || tour.discount) + "</span> " + lab(l, "discount_label", "tp_discount"), "t_ic4_d", (c) => c.discount_note, "tp_disc_note");
        texts.t_cashback = (l) => ui(l, "tp_cashback").split("{p}").join(pct);

        h += '<section class="py-20 px-6 max-w-7xl mx-auto bg-white"><div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">' +
            '<div data-aos="fade-right">' +
            (r.join_badge ? '<div class="text-xs font-bold tracking-widest text-gold uppercase mb-4" ' + tx("t_join_badge", (c) => c.join_badge) + "></div>" : "") +
            '<h2 class="font-serif text-4xl md:text-5xl font-bold text-teal-900 mb-6 leading-tight" ' + tx("t_join_title", (c) => c.join_title || c.title) + "></h2>" +
            String(r.join_p || "").split(/\n\s*\n/).filter((s) => s.trim()).map((_, i) =>
                '<p class="text-teal-900/70 font-light mb-6 leading-relaxed" ' + tx("t_join_p" + i, (c) => String(c.join_p || "").split(/\n\s*\n/)[i]) + "></p>").join("") +
            '<div class="mb-10">' +
            '<button type="button" id="book-btn" class="inline-flex items-center gap-2 bg-gold text-cream px-8 py-4 font-medium tracking-wide hover:bg-teal-900 transition duration-300 shadow-lg"><i data-lucide="calendar-check" class="w-5 h-5"></i><span data-i18n="tp_book">Book this tour</span></button>' +
            '<div class="flex items-center gap-2 text-sm text-teal-900/70 mt-3"><i data-lucide="gift" class="w-4 h-4 text-gold"></i><span data-i18n="t_cashback"></span></div>' +
            '<div class="flex flex-wrap gap-3 mt-6">' +
            '<a id="ask-wa" target="_blank" rel="noopener" href="' + TGS.whatsappUrl("") + '" class="inline-flex items-center gap-2 border border-[#25D366] text-[#128C7E] px-5 py-3 text-sm font-medium hover:bg-[#25D366] hover:text-white transition">' + TGS.icon("whatsapp", "w-5 h-5") + '<span data-i18n="tp_ask_wa">Ask on WhatsApp</span></a>' +
            '<a target="_blank" rel="noopener" href="' + TGS.telegramUrl() + '" class="inline-flex items-center gap-2 border border-[#229ED9] text-[#1c8ac0] px-5 py-3 text-sm font-medium hover:bg-[#229ED9] hover:text-white transition">' + TGS.icon("telegram", "w-5 h-5") + '<span data-i18n="tp_ask_tg">Ask on Telegram</span></a>' +
            "</div>" +
            "</div>" +
            '<div class="flex items-center"><div class="bg-cream rounded-full p-4 mr-4 flex-shrink-0"><i data-lucide="mail" class="w-6 h-6 text-gold"></i></div>' +
            '<div><div class="font-bold text-teal-900" data-i18n="email_us">Email Us</div><a href="mailto:info@tgstraveluz.com" class="text-teal-500 font-medium hover:text-gold transition">info@tgstraveluz.com</a></div></div>' +
            "</div>" +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-6" data-aos="fade-left" data-aos-delay="200">' + cards + "</div>" +
            "</div></section>";

        // ITINERARY + КАРТА
        const days = arr(r.days);
        if (days.length || arr(tour.route).length) {
            h += '<section class="py-20 px-6 max-w-3xl mx-auto">' +
                '<h2 class="font-serif text-4xl md:text-5xl font-bold text-gold text-center ' + (r.itinerary_hint ? "mb-3" : "mb-10") + '" data-aos="fade-up" ' + th("t_it_title", (l) => esc(val(l, (c) => c.itinerary_title) || ui(l, "tp_itinerary"))) + "></h2>" +
                (r.itinerary_hint ? '<p class="text-teal-900/60 text-sm font-light text-center mb-10" ' + tx("t_it_hint", (c) => c.itinerary_hint) + "></p>" : "") +
                (arr(tour.route).length ? '<div class="mb-10 rounded-2xl overflow-hidden border border-teal-900/15 shadow-lg relative z-0 h-[300px] md:h-[360px]"><div id="tourRouteMap" style="width:100%;height:100%;background:#f8f9fa;"></div></div>' : "") +
                '<div class="space-y-0 border-t border-teal-900/10" id="itinerary-accordion">' +
                days.map((_, i) =>
                    '<div class="accordion-item' + (i === 0 ? " active" : "") + ' border-b border-teal-900/10">' +
                    '<button class="accordion-trigger w-full flex justify-between items-center text-left py-5">' +
                    '<span class="font-serif text-lg font-bold text-teal-900" ' + tx("t_d" + i + "_t", (c) => c.days[i].title) + "></span>" +
                    '<i data-lucide="chevron-down" class="accordion-icon w-5 h-5 text-teal-900 flex-shrink-0"></i></button>' +
                    '<div class="accordion-content"><div class="pb-6 text-sm text-teal-900/70 font-light space-y-2" ' +
                    th("t_d" + i + "_b", (l) => arr(val(l, (c) => c.days[i].items)).map((it) => "<p>- " + esc(it) + "</p>").join("")) +
                    "></div></div></div>").join("") +
                "</div></section>";
        }

        // ЧТО ВКЛЮЧЕНО / НЕ ВКЛЮЧЕНО
        const inc = arr(r.included), exc = arr(r.excluded);
        if (inc.length || exc.length) {
            const box = (list, key, prefix, icon, color, border, aos) => list.length ?
                '<div class="bg-cream p-8 rounded-xl border-t-4 ' + border + '" data-aos="' + aos + '">' +
                '<h3 class="font-serif text-2xl font-bold text-teal-900 mb-5" data-i18n="' + key + '"></h3><ul class="space-y-3 text-sm text-teal-900/80">' +
                list.map((_, i) => '<li class="flex items-start"><i data-lucide="' + icon + '" class="w-5 h-5 mr-3 ' + color + ' flex-shrink-0 mt-0.5"></i><span ' +
                    tx(prefix + i, (c) => (prefix === "t_inc" ? c.included : c.excluded)[i]) + "></span></li>").join("") + "</ul></div>" : "";
            h += '<section class="py-20 px-6 bg-white"><div class="max-w-5xl mx-auto">' +
                '<h2 class="font-serif text-3xl md:text-4xl font-bold text-teal-900 text-center mb-12" data-aos="fade-up" data-i18n="tp_inc_title"></h2>' +
                '<div class="grid grid-cols-1 ' + (inc.length && exc.length ? "md:grid-cols-2" : "") + ' gap-8">' +
                box(inc, "tp_inc_yes", "t_inc", "check-circle", "text-emerald-600", "border-teal-900", "fade-right") +
                box(exc, "tp_inc_no", "t_exc", "x-circle", "text-red-500", "border-gold", "fade-left") +
                "</div></div></section>";
        }

        // ОПИСАНИЕ ГОРОДОВ + ФОТО
        const cityTexts = arr(r.city_texts);
        if (cityTexts.length || gallery.length) {
            const half = Math.ceil(cityTexts.length / 2);
            const img = (src) => src ? '<div class="overflow-hidden h-64 image-zoom"><img src="' + esc(src) + '" alt="" class="w-full h-full object-cover" loading="lazy"></div>' : "";
            h += '<section class="pt-20 px-6 max-w-7xl mx-auto bg-white"><div class="grid grid-cols-1 lg:grid-cols-2 gap-12">' +
                '<div data-aos="fade-right" class="flex flex-col gap-6">' + paragraphs("t_ct", (c) => c.city_texts, 0, half) + img(gallery[0]) + "</div>" +
                '<div data-aos="fade-left" data-aos-delay="100" class="flex flex-col gap-6">' + img(gallery[1]) + paragraphs("t_ct", (c) => c.city_texts, half, cityTexts.length) + "</div>" +
                "</div></section>";
        }

        // ИЗЮМИНКИ + FAQ
        const faq = arr(r.faq);
        h += '<section class="py-20 px-6 max-w-7xl mx-auto bg-white"><div class="grid grid-cols-1 lg:grid-cols-2 gap-12">' +
            '<div data-aos="fade-right" class="space-y-6">' + paragraphs("t_hl", (c) => c.highlights, 0, 99) +
            '<div class="flex items-center pt-4"><div class="bg-cream rounded-full p-4 mr-4 flex-shrink-0"><i data-lucide="phone" class="w-6 h-6 text-gold"></i></div>' +
            '<div><div class="font-bold text-teal-900" data-i18n="have_q">Do You Have Any Questions?</div><span class="text-teal-900/70 text-sm" data-i18n="call_us">Call us </span><a href="tel:+998931849144" class="text-teal-500 font-medium hover:text-gold transition">+998 93 1849144</a></div></div>' +
            "</div>" +
            (faq.length ? '<div data-aos="fade-left" data-aos-delay="100"><div class="border border-teal-900/10" id="faq-accordion">' +
                faq.map((_, i) =>
                    '<div class="accordion-item' + (i === 0 ? " active" : "") + (i < faq.length - 1 ? " border-b border-teal-900/10" : "") + ' bg-cream">' +
                    '<button class="accordion-trigger w-full flex justify-between items-center text-left px-6 py-5">' +
                    '<span class="font-medium text-teal-900" ' + tx("t_fq" + i + "_q", (c) => c.faq[i].q) + "></span>" +
                    '<i data-lucide="chevron-down" class="accordion-icon w-5 h-5 text-teal-900 flex-shrink-0"></i></button>' +
                    '<div class="accordion-content"><div class="px-6 pb-5 text-sm text-teal-900/70 font-light" ' + tx("t_fq" + i + "_a", (c) => c.faq[i].a) + "></div></div></div>").join("") +
                "</div></div>" : "") +
            "</div></section>";

        root.innerHTML = h;
        TGS.registerTexts(texts);
        TGS.applyLang();
        TGS.refreshUi();
        bindAccordions();
        initRouteMap();
        document.getElementById("book-btn").addEventListener("click", openBooking);
        const wa = document.getElementById("ask-wa");
        const waText = () => (TGS.t("tp_wa_text") || "Hello! I'm interested in the tour") + " \"" + val(window.tgsLang || "en", (c) => c.title) + "\" — " + TGS.shareUrl(tour.slug);
        wa.href = TGS.whatsappUrl(waText());
        window.addEventListener("languageChanged", () => { wa.href = TGS.whatsappUrl(waText()); });
        addSeo();
    }

    // ── SEO: описание страницы и разметка Schema.org для Google ──
    function addSeo() {
        const c = TGS.pick(tour.content, "en");
        const desc = c.short_desc || c.subtitle || "";
        const setMeta = (attr, name, content) => {
            if (!content) return;
            let m = document.head.querySelector("meta[" + attr + '="' + name + '"]');
            if (!m) { m = document.createElement("meta"); m.setAttribute(attr, name); document.head.appendChild(m); }
            m.setAttribute("content", content);
        };
        const url = location.origin + location.pathname + "?t=" + encodeURIComponent(tour.slug);
        const img = tour.cover_image || tour.main_image || "";
        setMeta("name", "description", desc);
        setMeta("property", "og:title", (c.title || "") + " | TGS Travel");
        setMeta("property", "og:description", desc);
        setMeta("property", "og:image", img);
        setMeta("property", "og:url", url);
        let canon = document.head.querySelector('link[rel="canonical"]');
        if (!canon) { canon = document.createElement("link"); canon.rel = "canonical"; document.head.appendChild(canon); }
        canon.href = url;
        const ld = {
            "@context": "https://schema.org", "@type": "TouristTrip",
            name: c.title, description: desc, url: url,
            image: [tour.cover_image, tour.main_image].concat(arr(tour.gallery)).filter(Boolean).slice(0, 6),
            touristType: "Cultural tourism",
            itinerary: arr(tour.route).length ? { "@type": "ItemList", itemListElement: arr(tour.route).map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: (s.names && s.names.en) || s.name } })) } : undefined,
            offers: { "@type": "Offer", price: Number(tour.price), priceCurrency: "USD", availability: "https://schema.org/InStock", url: url },
            provider: { "@type": "TravelAgency", name: "TGS Travel", url: location.origin + "/", telephone: "+998931849144", email: "info@tgstraveluz.com" }
        };
        if (tour.duration_days) ld.duration = "P" + tour.duration_days + "D";
        const sc = document.createElement("script");
        sc.type = "application/ld+json";
        sc.textContent = JSON.stringify(ld);
        document.head.appendChild(sc);
    }

    function renderNotFound() {
        root.innerHTML = '<section class="pt-48 pb-32 px-6 text-center">' +
            '<h1 class="font-serif text-4xl md:text-5xl font-bold text-teal-900 mb-6" data-i18n="tp_not_found">Tour not found</h1>' +
            '<a href="uzbekistan-tours" class="inline-block bg-teal-900 text-cream px-8 py-4 font-medium hover:bg-gold transition" data-i18n="tp_back">Back to tours</a></section>';
        TGS.applyLang();
    }

    function bindAccordions() {
        root.querySelectorAll(".accordion-trigger").forEach((trigger) => {
            trigger.addEventListener("click", () => {
                const item = trigger.closest(".accordion-item");
                const wasActive = item.classList.contains("active");
                item.parentElement.querySelectorAll(".accordion-item").forEach((i) => i.classList.remove("active"));
                if (!wasActive) item.classList.add("active");
            });
        });
    }

    // ── Карта маршрута (как на остальных турах) ──
    // Путь строится по программе дней: «Бухара – Ташкент» = переезд Бухара → Ташкент,
    // поэтому на карте виден и обратный путь. Клик по дню показывает город или участок переезда.
    function initRouteMap() {
        const stops = arr(tour.route).filter((s) => isFinite(s.lat) && isFinite(s.lng));
        const el = document.getElementById("tourRouteMap");
        if (!el || !stops.length || typeof L === "undefined") return;

        const namesOf = (s) => [s.name].concat(Object.values(s.names || {}))
            .filter(Boolean).flatMap((n) => String(n).split("/")).map((n) => n.trim().toLowerCase()).filter((n) => n.length > 2);
        // Города, упомянутые в заголовке дня, в порядке упоминания
        function stopsInTitle(i) {
            for (const l of ["en", "ru"].concat(TGS.LANGS)) {
                let t = "";
                try { t = String(tour.content[l].days[i].title || "").toLowerCase(); } catch (e) { continue; }
                if (!t) continue;
                const found = [];
                stops.forEach((s, idx) => {
                    let pos = -1;
                    namesOf(s).forEach((n) => { const p = t.indexOf(n); if (p !== -1 && (pos === -1 || p < pos)) pos = p; });
                    if (pos !== -1) found.push({ idx, pos });
                });
                if (found.length) return found.sort((a, b) => a.pos - b.pos).map((f) => f.idx);
            }
            return [];
        }
        const days = arr(ru().days);
        let last = null;
        const dayStops = days.map((d, i) => {
            const f = stopsInTitle(i);
            if (!f.length) return [last === null ? 0 : last];
            // город не тот, где закончился прошлый день = переезд из прошлого города
            const seq = last === null || f[0] === last ? f : [last].concat(f);
            last = seq[seq.length - 1];
            return seq.filter((x, k) => k === 0 || x !== seq[k - 1]);
        });
        // Общий путь по дням (без повторов подряд); если дни не подошли — порядок городов
        let path = [];
        dayStops.forEach((ds) => ds.forEach((x) => { if (path[path.length - 1] !== x) path.push(x); }));
        if (new Set(path).size < 2) path = stops.map((_, i) => i);

        const nameOf = (s, l) => (s.names && (s.names[l] || s.names.en)) || s.name;
        function makeIcon(active) {
            const size = active ? 22 : 14;
            const ring = active ? '<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>' : "";
            const bg = active ? "bg-gold border-white" : "bg-teal-900 border-gold";
            return L.divIcon({
                html: '<div class="relative flex items-center justify-center" style="width:' + size + "px;height:" + size + 'px;">' + ring +
                    '<span class="relative inline-flex rounded-full ' + bg + ' border-2 shadow-md" style="width:' + (size - 4) + "px;height:" + (size - 4) + 'px;"></span></div>',
                className: "", iconSize: [size, size], iconAnchor: [size / 2, size / 2]
            });
        }
        const map = L.map("tourRouteMap", { scrollWheelZoom: false });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap", subdomains: ["a", "b", "c"] }).addTo(map);
        const ll = (i) => [stops[i].lat, stops[i].lng];
        const all = stops.map((_, i) => ll(i));
        const fitAll = (animate) => { if (all.length > 1) map.fitBounds(all, { padding: [40, 40], maxZoom: 8, animate: !!animate }); else map.setView(all[0], 7); };
        fitAll(false);
        if (path.length > 1) L.polyline(path.map(ll), { color: "#FFA62B", weight: 3, dashArray: "8, 8", opacity: 0.9 }).addTo(map);
        let seg = null;

        const markers = stops.map((s) => {
            const m = L.marker([s.lat, s.lng], { icon: makeIcon(false) }).addTo(map);
            m.bindTooltip(nameOf(s, window.tgsLang || "en"), { className: "route-tooltip", direction: "top", offset: [0, -10] });
            return m;
        });
        let current = 0;
        function highlight(dayIdx, fly) {
            current = dayIdx;
            const l = window.tgsLang || "en";
            const ds = dayStops[dayIdx] || [0];
            const active = ds[ds.length - 1];
            markers.forEach((m, k) => {
                m.setIcon(makeIcon(k === active));
                m.setTooltipContent(nameOf(stops[k], l));
                if (ds.indexOf(k) !== -1) m.openTooltip(); else m.closeTooltip();
            });
            if (seg) { map.removeLayer(seg); seg = null; }
            if (ds.length > 1) seg = L.polyline(ds.map(ll), { color: "#16697A", weight: 4, opacity: 0.9 }).addTo(map);
            if (!fly) return;
            if (ds.length > 1) map.flyToBounds(ds.map(ll), { padding: [60, 60], maxZoom: 8, duration: 1.2 });
            else map.flyTo(ll(active), 8, { duration: 1.2 });
        }
        // Карта получает размер не сразу (анимация появления) — подгоняем масштаб, когда она видна
        const refit = () => { map.invalidateSize(); fitAll(false); highlight(current, false); };
        setTimeout(refit, 400);
        setTimeout(refit, 1500);
        if (window.ResizeObserver) {
            let w = el.clientWidth;
            new ResizeObserver(() => { if (el.clientWidth && el.clientWidth !== w) { w = el.clientWidth; map.invalidateSize(); } }).observe(el);
        }
        highlight(0, false);
        document.querySelectorAll("#itinerary-accordion .accordion-trigger").forEach((btn, idx) => {
            btn.addEventListener("click", () => {
                const open = btn.closest(".accordion-item").classList.contains("active");
                if (open) highlight(idx, true);
                else { highlight(idx, false); map.flyToBounds(all, { padding: [40, 40], maxZoom: 8, duration: 1 }); }
            });
        });
        window.addEventListener("languageChanged", () => highlight(current, false));
    }

    // ── Бронирование ──
    const modal = document.getElementById("booking-modal");
    const body = document.getElementById("booking-body");
    function closeBooking() { modal.classList.add("hidden"); document.body.classList.remove("overflow-hidden"); }
    document.getElementById("booking-close").addEventListener("click", closeBooking);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeBooking(); });

    async function openBooking() {
        modal.classList.remove("hidden");
        document.body.classList.add("overflow-hidden");
        const db = await TGS.ready;
        const { data: s } = await db.auth.getSession();
        const next = encodeURIComponent(location.pathname.split("/").pop() + location.search);
        if (!s || !s.session) {
            body.innerHTML = '<p class="text-teal-900/80 mb-6" data-i18n="bk_login_needed"></p>' +
                '<div class="flex gap-3"><a href="account?next=' + next + '" class="flex-1 text-center bg-teal-900 text-cream py-3 font-medium hover:bg-gold transition" data-i18n="nav_login">Sign in</a></div>';
            TGS.applyLang();
            return;
        }
        const { data: prof } = await db.from("profiles").select("bonus_balance").eq("id", s.session.user.id).maybeSingle();
        const balance = Number((prof && prof.bonus_balance) || 0);
        const maxShare = 0.5;
        const field = "w-full bg-white border border-teal-900/15 px-3.5 py-2.5 text-sm text-teal-900 focus:border-gold";
        body.innerHTML =
            '<form id="booking-form" class="space-y-4">' +
            '<label class="block"><span class="text-xs font-bold tracking-wider uppercase text-teal-900/60" data-i18n="bk_people"></span>' +
            '<input type="number" name="people" min="1" max="50" value="1" required class="' + field + ' mt-1"></label>' +
            '<label class="block"><span class="text-xs font-bold tracking-wider uppercase text-teal-900/60" data-i18n="bk_date"></span>' +
            '<input type="date" name="date" class="' + field + ' mt-1"></label>' +
            '<label class="block"><span class="text-xs font-bold tracking-wider uppercase text-teal-900/60" data-i18n="bk_comment"></span>' +
            '<textarea name="comment" rows="2" class="' + field + ' mt-1 resize-none"></textarea></label>' +
            (balance > 0 ? '<label class="flex items-start gap-3 bg-white border border-gold/40 p-3 cursor-pointer"><input type="checkbox" name="bonus" class="mt-1 accent-[#FFA62B]">' +
                '<span class="text-sm"><span class="font-medium" data-i18n="bk_use_bonus"></span><br><span class="text-teal-900/60"><span data-i18n="bk_balance"></span>: <b class="text-gold">' + TGS.money(balance) + '</b> · <span id="bk-max"></span></span></span></label>' : "") +
            '<div class="flex justify-between items-center border-t border-teal-900/10 pt-4"><span class="font-medium" data-i18n="bk_total"></span><span id="bk-total" class="font-serif text-2xl font-bold text-teal-900"></span></div>' +
            '<button type="submit" class="w-full bg-teal-900 text-cream py-3.5 font-medium hover:bg-gold transition" data-i18n="bk_submit"></button>' +
            '<div id="bk-status" class="text-sm"></div></form>';
        TGS.applyLang();
        const bkMax = document.getElementById("bk-max");
        if (bkMax) bkMax.textContent = TGS.t("bk_max_bonus", { p: Math.round(maxShare * 100) });

        const form = document.getElementById("booking-form");
        function calc() {
            const people = Math.max(1, Math.min(50, parseInt(form.people.value, 10) || 1));
            const total = Number(tour.price) * people;
            const bonus = form.bonus && form.bonus.checked ? Math.min(balance, Math.round(total * maxShare * 100) / 100) : 0;
            document.getElementById("bk-total").innerHTML = bonus
                ? '<span class="text-base text-teal-900/40 line-through mr-2">' + TGS.money(total) + "</span>" + TGS.money(total - bonus)
                : TGS.money(total);
            if (TGS.currency() !== "USD") document.getElementById("bk-total").insertAdjacentHTML("beforeend", '<div class="text-xs font-sans font-normal text-teal-900/50 text-right">' + TGS.formatPrice(total - bonus) + "</div>");
            return { people, bonus };
        }
        form.addEventListener("input", calc);
        calc();
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const { people, bonus } = calc();
            const btn = form.querySelector('button[type="submit"]');
            const st = document.getElementById("bk-status");
            btn.disabled = true;
            const { error } = await db.rpc("create_booking", {
                p_tour_id: tour.id, p_people: people, p_travel_date: form.date.value || null,
                p_comment: form.comment.value || null, p_use_bonus: bonus
            });
            if (error) {
                console.error(error);
                btn.disabled = false;
                st.className = "text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3";
                st.textContent = TGS.t("bk_error");
                return;
            }
            body.innerHTML = '<div class="text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-4 mb-4" data-i18n="bk_success"></div>' +
                '<a href="account" class="block text-center bg-teal-900 text-cream py-3 font-medium hover:bg-gold transition" data-i18n="nav_account"></a>';
            TGS.applyLang();
        });
    }

    // ── Загрузка ──
    (async function () {
        const slug = new URLSearchParams(location.search).get("t");
        const db = await TGS.ready;
        if (db && slug) {
            const { data, error } = await db.from("tours").select("*").eq("slug", slug).maybeSingle();
            if (error) console.error(error);
            tour = data;
        }
        if (!tour) return renderNotFound();
        render();
    })();
})();
