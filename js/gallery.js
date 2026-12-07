// gallery.js — фотогалерея «Сквозь годы» на странице About Us.
// Фото добавляются в админке (вкладка «Галерея»), хранятся в таблице gallery.
(function () {
    const section = document.getElementById("gallery");
    if (!section) return;
    const grid = document.getElementById("gallery-grid");
    const filters = document.getElementById("gallery-filters");
    const box = document.getElementById("gallery-lightbox");
    let photos = [], shown = [], current = 0, year = "all";

    function waitTGS() {
        return new Promise((res) => {
            (function check() { if (window.TGS && window.TGS.ready) res(window.TGS.ready); else setTimeout(check, 50); })();
        });
    }
    const lang = () => window.tgsLang || "en";
    const cap = (p) => (p.caption && (p.caption[lang()] || p.caption.en || p.caption.ru)) || "";
    const esc = (s) => window.TGS.esc(s);

    function renderFilters() {
        const years = [...new Set(photos.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);
        if (years.length < 2) { filters.innerHTML = ""; return; }
        const chip = (val, label, i18n) =>
            '<button type="button" data-year="' + val + '" class="px-4 py-2 text-sm font-medium border transition ' +
            (String(year) === String(val) ? "bg-teal-900 text-cream border-teal-900" : "border-teal-900/20 text-teal-900 hover:border-gold hover:text-gold") + '"' +
            (i18n ? ' data-i18n="' + i18n + '"' : "") + ">" + esc(label) + "</button>";
        filters.innerHTML = chip("all", window.tgsTranslate("gal_all") || "All", "gal_all") + years.map((y) => chip(y, y)).join("");
        filters.querySelectorAll("[data-year]").forEach((b) => b.addEventListener("click", () => { year = b.dataset.year; renderFilters(); renderGrid(); }));
    }

    function renderGrid() {
        shown = photos.filter((p) => year === "all" || String(p.year) === String(year));
        grid.innerHTML = shown.map((p, i) => {
            const c = cap(p);
            const cat = window.tgsTranslate("gal_cat_" + p.category) || "";
            return '<figure class="group relative mb-3 md:mb-4 break-inside-avoid overflow-hidden cursor-zoom-in bg-white shadow-sm" data-i="' + i + '">' +
                '<img src="' + esc(p.image_url) + '" alt="' + esc(c) + '" loading="lazy" class="w-full h-auto block transition duration-700 group-hover:scale-105">' +
                '<figcaption class="absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-teal-900/90 via-teal-900/40 to-transparent text-cream opacity-0 group-hover:opacity-100 transition duration-500">' +
                '<div class="text-[10px] md:text-xs font-bold tracking-widest text-gold uppercase">' + (p.year || "") + (p.year && cat ? " · " : "") + esc(cat) + "</div>" +
                (c ? '<div class="text-xs md:text-sm font-light mt-1 line-clamp-2">' + esc(c) + "</div>" : "") +
                "</figcaption></figure>";
        }).join("");
        grid.querySelectorAll("figure").forEach((f) => f.addEventListener("click", () => open(parseInt(f.dataset.i, 10))));
    }

    function open(i) {
        current = (i + shown.length) % shown.length;
        const p = shown[current];
        document.getElementById("gl-img").src = p.image_url;
        document.getElementById("gl-year").textContent = p.year || "";
        document.getElementById("gl-cap").textContent = cap(p);
        box.classList.remove("hidden");
        document.body.classList.add("overflow-hidden");
    }
    function close() { box.classList.add("hidden"); document.body.classList.remove("overflow-hidden"); }
    document.getElementById("gl-close").addEventListener("click", close);
    document.getElementById("gl-prev").addEventListener("click", (e) => { e.stopPropagation(); open(current - 1); });
    document.getElementById("gl-next").addEventListener("click", (e) => { e.stopPropagation(); open(current + 1); });
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => {
        if (box.classList.contains("hidden")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") open(current - 1);
        if (e.key === "ArrowRight") open(current + 1);
    });
    window.addEventListener("languageChanged", () => { if (photos.length) { renderFilters(); renderGrid(); } });

    (async function () {
        const db = await waitTGS();
        if (!db) return;
        const { data, error } = await db.from("gallery").select("*")
            .order("year", { ascending: false, nullsFirst: false }).order("sort_order").order("created_at", { ascending: false });
        if (error || !data || !data.length) return;   // нет фото — раздел скрыт
        photos = data;
        section.classList.remove("hidden");
        renderFilters();
        renderGrid();
        if (window.lucide) window.lucide.createIcons();
        if (window.AOS) window.AOS.refresh();
    })();
})();
