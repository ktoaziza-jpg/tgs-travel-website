/* Страницы услуг: кнопки WhatsApp/Telegram, вкладки, FAQ и интерактив «Кто летает в Узбекистан» */
(function () {
    "use strict";
    const T = (k) => (window.tgsTranslate && window.tgsTranslate(k)) || "";
    const lang = () => window.tgsLang || "en";

    // ── Кнопки связи ──
    function ctas() {
        document.querySelectorAll("a[data-wa]").forEach((a) => {
            a.href = window.TGS && TGS.whatsappUrl ? TGS.whatsappUrl(T("cta_wa_text")) : "https://wa.me/998931815191";
            a.target = "_blank"; a.rel = "noopener";
        });
        document.querySelectorAll("a[data-tg]").forEach((a) => {
            a.href = window.TGS && TGS.telegramUrl ? TGS.telegramUrl() : "https://t.me/+998931849144";
            a.target = "_blank"; a.rel = "noopener";
        });
    }

    // ── Вкладки: [data-tabs] > [data-tab=x] + [data-panel=x] ──
    function tabs() {
        document.querySelectorAll("[data-tabs]").forEach((box) => {
            const btns = box.querySelectorAll("[data-tab]");
            const show = (id) => {
                btns.forEach((b) => b.classList.toggle("is-active", b.dataset.tab === id));
                box.querySelectorAll("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== id; });
            };
            btns.forEach((b) => b.addEventListener("click", () => show(b.dataset.tab)));
            if (btns[0]) show(btns[0].dataset.tab);
        });
    }

    // ── FAQ ──
    function faq() {
        document.querySelectorAll(".svc-faq-q").forEach((q) => {
            q.addEventListener("click", () => q.parentElement.classList.toggle("open"));
        });
    }

    // ── Кто летает в Узбекистан ──
    // [авиакомпания, [города вылета], аэропорты в Узбекистане, частота d=ежедневно r=регулярно s=сезон n=новый, узбекская?, есть ещё города?]
    const UZ = "Uzbekistan Airways", C6 = "Centrum Air", HH = "Qanot Sharq", US = "Silk Avia", FK = "Fly Khiva";    const AIR = [
        { c: "TR", g: "eu", a: [["Turkish Airlines", ["Istanbul"], "TAS SKD BHK", "d"], [UZ, ["Istanbul", "Ankara"], "TAS", "d", 1], [C6, ["Istanbul", "Antalya"], "TAS", "r", 1], ["AJet", ["Ankara"], "TAS", "r"], ["SunExpress", ["Izmir"], "TAS SKD", "r"], ["Pegasus Airlines", ["Istanbul"], "BHK", "n"], [HH, ["Istanbul", "Trabzon"], "TAS", "r", 1], [FK, ["Istanbul"], "TMJ", "n", 1]] },
        { c: "DE", g: "eu", a: [[UZ, ["Munich"], "TAS", "r", 1], [C6, ["Frankfurt"], "TAS", "s", 1], [HH, ["Frankfurt"], "TAS", "r", 1]] },
        { c: "GB", g: "eu", a: [[UZ, ["London"], "TAS", "r", 1], [HH, ["London"], "TAS", "s", 1]] },
        { c: "FR", g: "eu", a: [[UZ, ["Paris"], "TAS", "r", 1]] },
        { c: "IT", g: "eu", a: [[UZ, ["Milan", "Rome"], "TAS", "r", 1], [HH, ["Milan"], "TAS", "r", 1]] },
        { c: "ES", g: "eu", a: [[UZ, ["Madrid"], "TAS", "r", 1]] },
        { c: "PL", g: "eu", a: [["LOT Polish Airlines", ["Warsaw"], "TAS", "r"], [UZ, ["Warsaw"], "TAS", "n", 1]] },
        { c: "LV", g: "eu", a: [[UZ, ["Riga"], "TAS", "r", 1]] },
        { c: "DK", g: "eu", a: [[C6, ["Copenhagen"], "TAS", "r", 1]] },
        { c: "CZ", g: "eu", a: [[HH, ["Prague"], "TAS", "s", 1]] },
        { c: "HU", g: "eu", a: [[HH, ["Budapest"], "TAS", "s", 1]] },
        { c: "BG", g: "eu", a: [[HH, ["Burgas"], "TAS", "s", 1]] },
        { c: "AE", g: "me", a: [["flydubai", ["Dubai"], "TAS SKD", "d"], ["Air Arabia", ["Sharjah", "Abu Dhabi", "Ras Al Khaimah"], "TAS", "d"], ["Etihad Airways", ["Abu Dhabi"], "TAS", "r"], [UZ, ["Dubai"], "TAS", "d", 1], [C6, ["Dubai"], "TAS", "r", 1], [HH, ["Dubai"], "TAS", "r", 1]] },
        { c: "QA", g: "me", a: [["Qatar Airways", ["Doha"], "TAS", "r"]] },
        { c: "SA", g: "me", a: [["flynas", ["Jeddah", "Riyadh"], "TAS", "r"], ["flyadeal", ["Jeddah"], "TAS", "r"], [UZ, ["Jeddah"], "TAS", "r", 1], [HH, ["Jeddah", "Medina"], "TAS BHK", "r", 1]] },
        { c: "IL", g: "me", a: [[UZ, ["Tel Aviv"], "TAS", "r", 1], [C6, ["Tel Aviv"], "TAS", "r", 1], [HH, ["Tel Aviv"], "TAS SKD", "r", 1]] },
        { c: "OM", g: "me", a: [["Oman Air", ["Muscat"], "TAS", "r"], [C6, ["Salalah"], "TAS", "s", 1]] },
        { c: "EG", g: "me", a: [["Air Cairo", ["Sharm El Sheikh"], "TAS", "s"], [UZ, ["Sharm El Sheikh"], "TAS", "s", 1], [HH, ["Sharm El Sheikh"], "TAS", "r", 1]] },
        { c: "KR", g: "as", a: [["Korean Air", ["Seoul"], "TAS", "r"], [UZ, ["Seoul"], "TAS", "r", 1], [C6, ["Seoul"], "TAS", "r", 1], [HH, ["Seoul"], "TAS", "r", 1]] },
        { c: "JP", g: "as", a: [[UZ, ["Tokyo"], "TAS", "r", 1]] },
        { c: "CN", g: "as", a: [["Air China", ["Beijing", "Chongqing", "Urumqi"], "TAS", "r"], ["China Southern", ["Beijing", "Guangzhou", "Urumqi"], "TAS", "r"], ["China Eastern", ["Shanghai", "Xi'an"], "TAS", "r"], ["Loong Air", ["Chengdu", "Xi'an"], "TAS SKD", "r"], [UZ, ["Beijing", "Guangzhou", "Hangzhou", "Urumqi", "Sanya"], "TAS", "r", 1], [C6, ["Guangzhou"], "TAS", "r", 1], [HH, ["Beijing", "Guangzhou", "Hangzhou", "Sanya"], "TAS", "r", 1]] },
        { c: "IN", g: "as", a: [["IndiGo", ["Mumbai"], "TAS", "r"], [UZ, ["Delhi", "Mumbai"], "TAS", "r", 1], [C6, ["Delhi", "Hyderabad"], "TAS", "r", 1]] },
        { c: "TH", g: "as", a: [[UZ, ["Bangkok", "Phuket"], "TAS", "r", 1], [C6, ["Bangkok", "Phuket"], "TAS", "r", 1], [HH, ["Phuket", "Pattaya"], "TAS", "s", 1]] },
        { c: "MY", g: "as", a: [["AirAsia X", ["Kuala Lumpur"], "TAS", "r"], ["Batik Air", ["Kuala Lumpur"], "TAS", "r"], [UZ, ["Kuala Lumpur"], "TAS", "r", 1]] },
        { c: "VN", g: "as", a: [[UZ, ["Nha Trang"], "TAS", "r", 1], [C6, ["Nha Trang"], "TAS", "r", 1], [HH, ["Nha Trang", "Da Nang"], "TAS", "r", 1]] },
        { c: "ID", g: "as", a: [[HH, ["Bali"], "TAS", "s", 1]] },
        { c: "MV", g: "as", a: [[C6, ["Malé"], "TAS", "r", 1]] },
        { c: "PK", g: "as", a: [[UZ, ["Lahore", "Islamabad"], "TAS", "r", 1], [C6, ["Lahore", "Karachi"], "TAS", "r", 1]] },
        { c: "RU", g: "cis", a: [["Aeroflot", ["Moscow", "St Petersburg"], "TAS SKD BHK", "d"], [UZ, ["Moscow", "St Petersburg", "Kazan", "Yekaterinburg"], "TAS", "d", 1, 1], [C6, ["Moscow", "St Petersburg", "Kazan", "Novosibirsk"], "TAS", "d", 1, 1], [HH, ["Moscow", "St Petersburg"], "TAS SKD", "r", 1], ["Ural Airlines", ["Moscow", "Yekaterinburg", "Sochi"], "TAS SKD", "r"], ["S7 Airlines", ["Novosibirsk"], "TAS SKD", "r"], ["Pobeda", ["Moscow"], "TAS SKD", "r"], ["Utair", ["Moscow", "Tyumen", "Surgut"], "TAS SKD BHK", "r"]] },
        { c: "KZ", g: "cis", a: [["Air Astana", ["Almaty", "Astana"], "TAS", "d"], ["FlyArystan", ["Astana", "Almaty"], "TAS SKD", "r"], ["SCAT Airlines", ["Turkistan"], "SKD BHK", "r"], [UZ, ["Almaty", "Astana"], "TAS", "r", 1], [C6, ["Almaty", "Astana"], "TAS", "r", 1], [HH, ["Almaty"], "TAS", "r", 1], [US, ["Turkistan"], "SKD", "r", 1]] },
        { c: "KG", g: "cis", a: [["Aero Nomad", ["Bishkek"], "TAS", "r"], [UZ, ["Bishkek"], "TAS", "r", 1], [C6, ["Bishkek", "Osh"], "TAS", "r", 1], [HH, ["Bishkek"], "TAS", "n", 1], [US, ["Issyk-Kul"], "TAS", "s", 1]] },
        { c: "TJ", g: "cis", a: [["Somon Air", ["Dushanbe"], "TAS", "r"]] },
        { c: "AZ", g: "cis", a: [["Azerbaijan Airlines", ["Baku"], "TAS SKD", "r"], [UZ, ["Baku"], "TAS", "r", 1], [C6, ["Baku"], "TAS", "r", 1]] },
        { c: "GE", g: "cis", a: [[UZ, ["Tbilisi"], "TAS", "r", 1], [C6, ["Tbilisi"], "TAS", "r", 1]] },
        { c: "AM", g: "cis", a: [["Shirak Avia", ["Yerevan"], "TAS", "r"]] },
        { c: "BY", g: "cis", a: [["Belavia", ["Minsk"], "TAS", "r"], [UZ, ["Minsk"], "TAS", "r", 1]] },
        { c: "US", g: "am", a: [[UZ, ["New York"], "TAS", "r", 1], [HH, ["New York"], "TAS", "n", 1]] }
    ];
    const CITY_RU = {
        "Istanbul": "Стамбул", "Ankara": "Анкара", "Antalya": "Анталья", "Izmir": "Измир", "Munich": "Мюнхен", "Frankfurt": "Франкфурт",
        "London": "Лондон", "Paris": "Париж", "Milan": "Милан", "Rome": "Рим", "Madrid": "Мадрид", "Warsaw": "Варшава", "Riga": "Рига",
        "Copenhagen": "Копенгаген", "Dubai": "Дубай", "Sharjah": "Шарджа", "Abu Dhabi": "Абу-Даби", "Ras Al Khaimah": "Рас-эль-Хайма",
        "Doha": "Доха", "Jeddah": "Джидда", "Riyadh": "Эр-Рияд", "Tel Aviv": "Тель-Авив", "Muscat": "Маскат", "Salalah": "Салала",
        "Sharm El Sheikh": "Шарм-эль-Шейх", "Seoul": "Сеул", "Tokyo": "Токио", "Beijing": "Пекин", "Chongqing": "Чунцин", "Urumqi": "Урумчи",
        "Guangzhou": "Гуанчжоу", "Shanghai": "Шанхай", "Xi'an": "Сиань", "Chengdu": "Чэнду", "Hangzhou": "Ханчжоу", "Sanya": "Санья",
        "Mumbai": "Мумбаи", "Delhi": "Дели", "Hyderabad": "Хайдарабад", "Bangkok": "Бангкок", "Phuket": "Пхукет", "Kuala Lumpur": "Куала-Лумпур",
        "Nha Trang": "Нячанг", "Malé": "Мале", "Lahore": "Лахор", "Islamabad": "Исламабад", "Karachi": "Карачи", "Moscow": "Москва",
        "St Petersburg": "Санкт-Петербург", "Kazan": "Казань", "Yekaterinburg": "Екатеринбург", "Novosibirsk": "Новосибирск", "Sochi": "Сочи",
        "Tyumen": "Тюмень", "Surgut": "Сургут", "Almaty": "Алматы", "Astana": "Астана", "Turkistan": "Туркестан", "Bishkek": "Бишкек",
        "Osh": "Ош", "Dushanbe": "Душанбе", "Baku": "Баку", "Tbilisi": "Тбилиси", "Yerevan": "Ереван", "Minsk": "Минск", "New York": "Нью-Йорк", "Trabzon": "Трабзон", "Medina": "Медина", "Da Nang": "Дананг", "Pattaya": "Паттайя", "Burgas": "Бургас", "Prague": "Прага", "Budapest": "Будапешт", "Bali": "Бали", "Issyk-Kul": "Иссык-Куль"
    };
    const HOME = { ru: "RU", de: "DE", fr: "FR", tr: "TR", en: "GB" };
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    function explorer() {
        const root = document.getElementById("air-explorer");
        if (!root) return;
        let region = "all", query = "", selected = HOME[lang()] || "TR";
        const countryName = (c) => {
            try { return new Intl.DisplayNames([lang()], { type: "region" }).of(c); } catch (e) { return c; }
        };
        const city = (n) => (lang() === "ru" && CITY_RU[n]) || n;
        const flag = (c) => '<img src="https://flagcdn.com/w40/' + c.toLowerCase() + '.png" alt="" class="air-flag" loading="lazy">';

        function list() {
            const q = query.trim().toLowerCase();
            return AIR.filter((x) => (region === "all" || x.g === region) &&
                (!q || countryName(x.c).toLowerCase().indexOf(q) !== -1 || x.a.some((a) => a[0].toLowerCase().indexOf(q) !== -1 || a[1].some((ci) => ci.toLowerCase().indexOf(q) !== -1 || city(ci).toLowerCase().indexOf(q) !== -1))));
        }
        function render() {
            const items = list();
            if (items.length && !items.some((x) => x.c === selected)) selected = items[0].c;
            root.querySelectorAll("[data-region]").forEach((b) => b.classList.toggle("is-active", b.dataset.region === region));
            root.querySelector(".air-countries").innerHTML = items.length ? items.map((x) =>
                '<button type="button" class="air-country' + (x.c === selected ? " is-active" : "") + '" data-c="' + x.c + '">' + flag(x.c) +
                '<span class="air-cname">' + esc(countryName(x.c)) + '</span><span class="air-count">' + x.a.length + "</span></button>").join("")
                : '<div class="air-empty">' + esc(T("air_nothing")) + "</div>";
            const cur = AIR.find((x) => x.c === selected);
            const det = root.querySelector(".air-detail");
            if (!cur || !items.length) { det.innerHTML = ""; return; }
            det.innerHTML = '<div class="air-dhead">' + flag(cur.c) + "<div><div class=\"air-dlabel\">" + esc(T("air_from")) + "</div><h3>" + esc(countryName(cur.c)) + "</h3></div>" +
                '<div class="air-dnum"><b>' + cur.a.length + "</b>" + esc(T("air_airlines")) + "</div></div>" +
                cur.a.map((a) => {
                    const cities = a[1].map(city).join(" · ") + (a[5] ? " " + T("air_more") : "");
                    const to = a[2].split(" ").map((p) => T("ap_" + p)).join(" · ");
                    return '<div class="air-card' + (a[4] ? " is-uz" : "") + '"><div class="air-cardtop"><div class="air-name"><i data-lucide="plane" class="w-4 h-4"></i>' + esc(a[0]) + "</div>" +
                        '<span class="air-freq air-f-' + a[3] + '">' + esc(T("f_" + a[3])) + "</span></div>" +
                        '<div class="air-route"><span>' + esc(cities) + '</span><i data-lucide="arrow-right" class="w-4 h-4 text-gold shrink-0"></i><span>' + esc(to) + "</span></div>" +
                        (a[4] ? '<div class="air-uz">' + esc(T("air_uz_badge")) + "</div>" : "") + "</div>";
                }).join("");
            if (window.lucide) lucide.createIcons();
        }
        root.addEventListener("click", (e) => {
            const r = e.target.closest("[data-region]");
            if (r) { region = r.dataset.region; render(); return; }
            const c = e.target.closest("[data-c]");
            if (c) {
                selected = c.dataset.c; render();
                if (window.innerWidth < 1024) root.querySelector(".air-detail").scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
        root.querySelector(".air-search").addEventListener("input", (e) => { query = e.target.value; render(); });
        window.addEventListener("languageChanged", () => setTimeout(render, 0));
        render();
    }

    // ── Время в пути на языке страницы ──
    function times() {
        document.querySelectorAll(".svc-time").forEach((el) => {
            el.textContent = "≈ " + el.dataset.h + " " + T("u_h") + (el.dataset.m ? " " + el.dataset.m + " " + T("u_min") : "");
        });
    }

    // ── Диапазоны цен «от – до» в выбранной валюте (один знак ≈) ──
    function ranges() {
        if (!window.TGS || !TGS.formatPrice) return;
        document.querySelectorAll(".svc-range").forEach((el) => {
            el.textContent = TGS.formatPrice(el.dataset.min) + " – " + TGS.formatPrice(el.dataset.max).replace(/^≈\s*/, "");
        });
    }
    window.addEventListener("currencyChanged", ranges);
    window.addEventListener("languageChanged", () => setTimeout(ranges, 0));

    function init() { ctas(); tabs(); faq(); explorer(); times(); ranges(); setTimeout(ranges, 1500); }
    window.addEventListener("languageChanged", () => setTimeout(times, 0));
    window.addEventListener("languageChanged", () => setTimeout(ctas, 0));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
