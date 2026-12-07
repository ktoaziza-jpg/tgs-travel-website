// blog.js — блог TGS: blog.html (список) и blog.html?p=<адрес> (статья).
// Статьи пишутся в админке (вкладка «Блог»), хранятся в таблице posts.
//
// Формат текста статьи (поле body):
//   абзацы разделяются пустой строкой
//   ## Подзаголовок
//   - пункт списка
//   ![подпись](https://ссылка-на-фото.jpg)
(function () {
    const root = document.getElementById("blog-root");
    const esc = (s) => TGS.esc(s);
    const lang = () => window.tgsLang || "en";
    const pick = (p) => TGS.pick(p.content, lang());
    let posts = [], post = null;

    function fmtDate(d) {
        const loc = { en: "en-GB", ru: "ru-RU", fr: "fr-FR", de: "de-DE", tr: "tr-TR" }[lang()] || "en-GB";
        return new Date(d).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" });
    }
    function minutes(body) {
        return Math.max(1, Math.round(String(body || "").split(/\s+/).length / 200));
    }
    const T = (k) => window.tgsTranslate(k) || "";

    // Текст статьи → HTML
    function bodyHtml(body) {
        const blocks = String(body || "").replace(/\r/g, "").split(/\n\s*\n/);
        return blocks.map((b) => {
            const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
            if (!lines.length) return "";
            let out = "", para = [], list = [];
            const flush = () => {
                if (para.length) { out += "<p>" + esc(para.join(" ")) + "</p>"; para = []; }
                if (list.length) { out += "<ul>" + list.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>"; list = []; }
            };
            lines.forEach((l) => {
                const img = l.match(/^!\[(.*?)\]\((https?:\/\/[^)\s]+)\)$/);
                if (img) { flush(); out += '<figure><img src="' + esc(img[2]) + '" alt="' + esc(img[1]) + '" loading="lazy">' + (img[1] ? '<figcaption class="text-xs text-teal-900/50 text-center mt-3">' + esc(img[1]) + "</figcaption>" : "") + "</figure>"; }
                else if (/^##\s+/.test(l)) { flush(); out += "<h2>" + esc(l.replace(/^##\s+/, "")) + "</h2>"; }
                else if (/^[-•]\s+/.test(l)) { if (para.length) { out += "<p>" + esc(para.join(" ")) + "</p>"; para = []; } list.push(l.replace(/^[-•]\s+/, "")); }
                else { if (list.length) flush(); para.push(l); }
            });
            flush();
            return out;
        }).join("");
    }

    function card(p, i) {
        const c = pick(p);
        return '<a href="blog.html?p=' + encodeURIComponent(p.slug) + '" class="group block bg-white shadow-sm hover:shadow-xl transition duration-500 overflow-hidden" data-aos="fade-up" data-aos-delay="' + ((i % 3) + 1) * 100 + '">' +
            '<div class="h-56 overflow-hidden image-zoom"><img src="' + esc(p.cover_image || "tgslogo.png") + '" alt="' + esc(c.title) + '" class="w-full h-full object-cover" loading="lazy"></div>' +
            '<div class="p-7"><div class="text-xs font-bold tracking-widest text-gold uppercase mb-3">' + esc(fmtDate(p.published_at)) + " · " + minutes(c.body) + " " + esc(T("blog_min")) + "</div>" +
            '<h3 class="font-serif text-2xl font-bold text-teal-900 mb-3 leading-snug group-hover:text-gold transition">' + esc(c.title) + "</h3>" +
            '<p class="text-teal-900/70 font-light text-sm leading-relaxed line-clamp-3 mb-5">' + esc(c.excerpt) + "</p>" +
            '<span class="inline-flex items-center gap-2 text-sm font-medium text-teal-900 border-b border-gold pb-0.5">' + esc(T("blog_read")) + ' <i data-lucide="arrow-right" class="w-4 h-4"></i></span></div></a>';
    }

    function renderList() {
        const [first, ...rest] = posts;
        let h = '<section class="relative pt-44 pb-20 px-6 bg-teal-900 text-cream overflow-hidden">' +
            '<div class="absolute -top-40 -right-40 w-[30rem] h-[30rem] rounded-full bg-teal-500/20 blur-3xl"></div>' +
            '<div class="relative max-w-3xl mx-auto text-center">' +
            '<div class="text-xs font-bold tracking-widest text-gold uppercase mb-4" data-i18n="blog_badge"></div>' +
            '<h1 class="font-serif text-5xl md:text-6xl font-bold mb-6" data-i18n="blog_title"></h1>' +
            '<p class="text-cream/75 font-light text-lg" data-i18n="blog_desc"></p></div></section>';
        if (!posts.length) {
            h += '<section class="py-32 px-6 text-center text-teal-900/60"><i data-lucide="feather" class="w-10 h-10 text-gold mx-auto mb-4"></i><p data-i18n="blog_empty"></p></section>';
        } else {
            const c = pick(first);
            h += '<section class="max-w-7xl mx-auto px-6 -mt-10 relative z-10">' +
                '<a href="blog.html?p=' + encodeURIComponent(first.slug) + '" class="group grid lg:grid-cols-2 bg-white shadow-2xl overflow-hidden" data-aos="fade-up">' +
                '<div class="h-72 lg:h-[26rem] overflow-hidden image-zoom"><img src="' + esc(first.cover_image || "tgslogo.png") + '" alt="' + esc(c.title) + '" class="w-full h-full object-cover"></div>' +
                '<div class="p-8 md:p-12 flex flex-col justify-center"><div class="text-xs font-bold tracking-widest text-gold uppercase mb-4">' + esc(fmtDate(first.published_at)) + " · " + minutes(c.body) + " " + esc(T("blog_min")) + "</div>" +
                '<h2 class="font-serif text-3xl md:text-4xl font-bold text-teal-900 mb-5 leading-tight group-hover:text-gold transition">' + esc(c.title) + "</h2>" +
                '<p class="text-teal-900/70 font-light leading-relaxed mb-8">' + esc(c.excerpt) + "</p>" +
                '<span class="inline-flex items-center gap-2 self-start bg-teal-900 text-cream px-6 py-3 text-sm font-medium group-hover:bg-gold transition">' + esc(T("blog_read")) + ' <i data-lucide="arrow-right" class="w-4 h-4"></i></span></div></a></section>';
            if (rest.length) h += '<section class="max-w-7xl mx-auto px-6 py-20"><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">' + rest.map(card).join("") + "</div></section>";
            else h += '<div class="h-20"></div>';
        }
        root.innerHTML = h;
        document.title = T("page_title");
        done();
    }

    function renderPost() {
        const c = pick(post);
        const url = location.origin + location.pathname + "?p=" + encodeURIComponent(post.slug);
        const share = encodeURIComponent(c.title + " — " + url);
        const others = posts.filter((p) => p.id !== post.id).slice(0, 3);
        let h = '<section class="relative pt-40 pb-28 px-6 bg-teal-900 overflow-hidden">' +
            (post.cover_image ? '<img src="' + esc(post.cover_image) + '" alt="" class="absolute inset-0 w-full h-full object-cover opacity-30">' : "") +
            '<div class="absolute inset-0 bg-gradient-to-b from-teal-900/70 to-teal-900/90"></div>' +
            '<div class="relative max-w-3xl mx-auto text-center text-cream">' +
            '<a href="blog.html" class="inline-flex items-center gap-1 text-xs font-bold tracking-widest text-gold uppercase mb-6 hover:text-cream transition"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i><span data-i18n="blog_back"></span></a>' +
            '<h1 class="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6">' + esc(c.title) + "</h1>" +
            '<div class="text-sm text-cream/70">' + esc(fmtDate(post.published_at)) + " · " + minutes(c.body) + " " + esc(T("blog_min")) + "</div></div></section>" +
            '<article class="max-w-3xl mx-auto px-6 -mt-14 relative z-10"><div class="bg-white shadow-xl px-6 py-10 md:px-14 md:py-14">' +
            (c.excerpt ? '<p class="font-serif text-xl md:text-2xl text-teal-900/80 italic leading-relaxed mb-10 pb-10 border-b border-teal-900/10">' + esc(c.excerpt) + "</p>" : "") +
            '<div class="post-body text-teal-900/85 text-[17px] font-light">' + bodyHtml(c.body) + "</div>" +
            '<div class="flex flex-wrap items-center gap-3 mt-12 pt-8 border-t border-teal-900/10">' +
            '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + share + '" class="w-10 h-10 rounded-full flex items-center justify-center text-white" style="background:#25D366" aria-label="WhatsApp">' + TGS.icon("whatsapp", "w-5 h-5") + "</a>" +
            '<a target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(url) + "&text=" + encodeURIComponent(c.title) + '" class="w-10 h-10 rounded-full flex items-center justify-center text-white" style="background:#229ED9" aria-label="Telegram">' + TGS.icon("telegram", "w-5 h-5") + "</a>" +
            '<button type="button" id="copy-link" class="w-10 h-10 rounded-full flex items-center justify-center border border-teal-900/20 text-teal-900 hover:border-gold hover:text-gold transition" aria-label="Copy link"><i data-lucide="link" class="w-4 h-4"></i></button>' +
            "</div></div></article>" +
            '<section class="max-w-3xl mx-auto px-6 py-16"><div class="bg-gold text-white p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 justify-between">' +
            '<div><div class="font-serif text-2xl font-bold mb-1" data-i18n="blog_cta_t"></div><p class="text-white/90 text-sm" data-i18n="blog_cta_d"></p></div>' +
            '<a href="uzbekistan-tours.html" class="bg-teal-900 text-cream px-7 py-3.5 font-medium whitespace-nowrap hover:bg-white hover:text-teal-900 transition" data-i18n="blog_cta_btn"></a></div></section>' +
            (others.length ? '<section class="max-w-7xl mx-auto px-6 pb-24"><h2 class="font-serif text-3xl font-bold text-teal-900 mb-10 text-center" data-i18n="blog_more"></h2>' +
                '<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">' + others.map(card).join("") + "</div></section>" : "");
        root.innerHTML = h;
        document.title = c.title + " | TGS Travel";
        const btn = document.getElementById("copy-link");
        btn.addEventListener("click", () => { navigator.clipboard && navigator.clipboard.writeText(url); btn.classList.add("text-gold", "border-gold"); });
        seo(c, url);
        done();
    }

    function seo(c, url) {
        const setMeta = (attr, name, content) => {
            if (!content) return;
            let m = document.head.querySelector("meta[" + attr + '="' + name + '"]');
            if (!m) { m = document.createElement("meta"); m.setAttribute(attr, name); document.head.appendChild(m); }
            m.setAttribute("content", content);
        };
        setMeta("name", "description", c.excerpt);
        setMeta("property", "og:type", "article");
        setMeta("property", "og:title", c.title);
        setMeta("property", "og:description", c.excerpt);
        setMeta("property", "og:image", post.cover_image);
        setMeta("property", "og:url", url);
        const canon = document.head.querySelector('link[rel="canonical"]');
        if (canon) canon.href = url;
        let ld = document.getElementById("post-ld");
        if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "post-ld"; document.head.appendChild(ld); }
        ld.textContent = JSON.stringify({
            "@context": "https://schema.org", "@type": "BlogPosting", headline: c.title, description: c.excerpt,
            image: post.cover_image ? [post.cover_image] : undefined, datePublished: post.published_at, dateModified: post.updated_at,
            mainEntityOfPage: url, inLanguage: lang(),
            author: { "@type": "Organization", name: "TGS Travel" },
            publisher: { "@type": "Organization", name: "TGS Travel", logo: { "@type": "ImageObject", url: location.origin + "/tgslogo.png" } }
        });
    }

    function renderNotFound() {
        root.innerHTML = '<section class="pt-48 pb-32 px-6 text-center"><h1 class="font-serif text-4xl font-bold text-teal-900 mb-6" data-i18n="blog_nf"></h1>' +
            '<a href="blog.html" class="inline-block bg-teal-900 text-cream px-8 py-4 font-medium hover:bg-gold transition" data-i18n="blog_back"></a></section>';
        done();
    }

    function done() {
        TGS.applyLang();
        if (post) document.title = pick(post).title + " | TGS Travel";
        TGS.refreshUi();
    }

    function render() {
        if (post) renderPost();
        else if (new URLSearchParams(location.search).get("p")) renderNotFound();
        else renderList();
    }

    let rendering = false;
    window.addEventListener("languageChanged", () => {
        if (rendering || !root.dataset.loaded) return;
        rendering = true;
        render();
        rendering = false;
    });

    (async function () {
        const db = await TGS.ready;
        if (db) {
            const { data, error } = await db.from("posts").select("*").eq("status", "published").order("published_at", { ascending: false });
            if (error) console.error(error);
            posts = data || [];
        }
        const slug = new URLSearchParams(location.search).get("p");
        post = slug ? posts.find((p) => p.slug === slug) || null : null;
        root.dataset.loaded = "1";
        rendering = true;
        render();
        rendering = false;
    })();
})();
