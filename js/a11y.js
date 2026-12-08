// Специальные возможности (версия для слабовидящих).
// Кнопка слева внизу открывает панель: цветовые режимы, размер шрифта, масштаб, экранный диктор,
// режим чтения, интервалы, концентрация. Настройки сохраняются в браузере и действуют на всех страницах.
(function () {
    "use strict";
    if (window.__tgsA11y) return;
    window.__tgsA11y = true;

    const KEY = "tgs_a11y";
    const FONT = [80, 90, 100, 110, 120, 130, 140, 150, 175, 200];
    const SCALE = [100, 110, 120, 130, 140, 150];
    const DEF = { mode: "normal", font: 2, scale: 0, narrator: false, lh: 0, ws: 0, ls: 0, focus: false };

    const T = {
        en: { title: "Accessibility", open: "Accessibility options", close: "Close", m_normal: "Normal", m_contrast: "High contrast", m_gray: "Grayscale", m_noimg: "Hide images", font: "Font size:", scale: "Scale:", narrator: "Screen reader:", narrator_help: "Hover over text or select it, and it will be read aloud.", enable: "Enable / Disable", reading: "Reading mode", reading_close: "Close reading mode", lh: "Line height:", ws: "Word spacing:", ls: "Letter spacing:", s0: "Normal", s1: "Big", s2: "Bigger", focus: "Concentration:", reset: "Reset", no_speech: "Your browser does not support speech." },
        ru: { title: "Специальные возможности", open: "Версия для слабовидящих", close: "Закрыть", m_normal: "Обычный режим", m_contrast: "Высокий контраст", m_gray: "Чёрно-белый", m_noimg: "Без изображений", font: "Размер шрифта:", scale: "Масштаб:", narrator: "Экранный диктор:", narrator_help: "Наведите курсор на текст или выделите его — диктор прочитает его вслух.", enable: "Включить / Выключить", reading: "Режим чтения", reading_close: "Закрыть режим чтения", lh: "Межстрочный интервал:", ws: "Интервал между словами:", ls: "Интервал между буквами:", s0: "Обычный", s1: "Большой", s2: "Очень большой", focus: "Концентрация:", reset: "Сбросить", no_speech: "Ваш браузер не поддерживает озвучивание." },
        fr: { title: "Accessibilité", open: "Options d'accessibilité", close: "Fermer", m_normal: "Normal", m_contrast: "Contraste élevé", m_gray: "Noir et blanc", m_noimg: "Masquer les images", font: "Taille du texte :", scale: "Échelle :", narrator: "Lecteur d'écran :", narrator_help: "Survolez un texte ou sélectionnez-le pour l'entendre à voix haute.", enable: "Activer / Désactiver", reading: "Mode lecture", reading_close: "Fermer le mode lecture", lh: "Interligne :", ws: "Espacement des mots :", ls: "Espacement des lettres :", s0: "Normal", s1: "Grand", s2: "Très grand", focus: "Concentration :", reset: "Réinitialiser", no_speech: "Votre navigateur ne prend pas en charge la synthèse vocale." },
        de: { title: "Barrierefreiheit", open: "Optionen für Barrierefreiheit", close: "Schließen", m_normal: "Normal", m_contrast: "Hoher Kontrast", m_gray: "Graustufen", m_noimg: "Bilder ausblenden", font: "Schriftgröße:", scale: "Skalierung:", narrator: "Vorlesefunktion:", narrator_help: "Fahren Sie über einen Text oder markieren Sie ihn – er wird vorgelesen.", enable: "Ein / Aus", reading: "Lesemodus", reading_close: "Lesemodus schließen", lh: "Zeilenhöhe:", ws: "Wortabstand:", ls: "Zeichenabstand:", s0: "Normal", s1: "Groß", s2: "Sehr groß", focus: "Konzentration:", reset: "Zurücksetzen", no_speech: "Ihr Browser unterstützt keine Sprachausgabe." },
        tr: { title: "Erişilebilirlik", open: "Erişilebilirlik seçenekleri", close: "Kapat", m_normal: "Normal", m_contrast: "Yüksek kontrast", m_gray: "Siyah beyaz", m_noimg: "Görselleri gizle", font: "Yazı boyutu:", scale: "Ölçek:", narrator: "Ekran okuyucu:", narrator_help: "Bir metnin üzerine gelin veya seçin; sesli okunacaktır.", enable: "Aç / Kapat", reading: "Okuma modu", reading_close: "Okuma modunu kapat", lh: "Satır yüksekliği:", ws: "Kelime aralığı:", ls: "Harf aralığı:", s0: "Normal", s1: "Büyük", s2: "Daha büyük", focus: "Odaklanma:", reset: "Sıfırla", no_speech: "Tarayıcınız sesli okumayı desteklemiyor." }
    };
    const VOICE = { en: "en-US", ru: "ru-RU", fr: "fr-FR", de: "de-DE", tr: "tr-TR" };
    const lang = () => { const l = window.tgsLang || document.documentElement.lang || "en"; return T[l] ? l : "en"; };
    const t = (k) => T[lang()][k] || T.en[k];

    let S = Object.assign({}, DEF);
    try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* пусто */ }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* пусто */ } };

    // ── Стили ──
    const TXT = ":is(p,li,a,span,h1,h2,h3,h4,h5,h6,td,th,label,blockquote,figcaption,button,input,textarea,select,div,strong,em,small)";
    const NOT = ":not(#tgs-a11y, #tgs-a11y *)";
    const css = `
html,body{overflow-x:clip}
#tgs-a11y{font-family:Inter,Arial,sans-serif;font-size:16px;line-height:1.4;letter-spacing:normal;word-spacing:normal;color:#16697A}
#tgs-a11y *{box-sizing:border-box;font-family:inherit}
#tgs-a11y-btn{position:fixed;left:16px;bottom:20px;z-index:2147483000;width:52px;height:52px;border-radius:50%;border:0;background:#16697A;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;transition:transform .2s,background .2s}
#tgs-a11y-btn:hover{transform:scale(1.08);background:#FFA62B}
#tgs-a11y-btn:focus-visible,#tgs-a11y button:focus-visible,#tgs-a11y input:focus-visible{outline:3px solid #FFA62B;outline-offset:2px}
#tgs-a11y-ov{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .25s}
#tgs-a11y.open #tgs-a11y-ov{opacity:1;pointer-events:auto}
#tgs-a11y-panel{position:fixed;top:0;right:0;bottom:0;z-index:2147483002;width:min(400px,100vw);background:#fff;box-shadow:-10px 0 40px rgba(0,0,0,.2);transform:translateX(105%);transition:transform .3s ease;display:flex;flex-direction:column}
#tgs-a11y.open #tgs-a11y-panel{transform:none}
#tgs-a11y .a-head{display:flex;align-items:center;gap:12px;padding:18px 20px;border-bottom:1px solid #e5edef}
#tgs-a11y .a-head h2{flex:1;margin:0;font-size:19px;font-weight:600;text-align:center;color:#16697A}
#tgs-a11y .a-x{width:36px;height:36px;border:0;background:none;color:#16697A;cursor:pointer;border-radius:6px;display:flex;align-items:center;justify-content:center}
#tgs-a11y .a-x:hover{background:#f1f5f6}
#tgs-a11y .a-body{overflow-y:auto;padding:4px 20px 24px;flex:1}
#tgs-a11y .a-sec{padding:16px 0;border-bottom:1px solid #e5edef}
#tgs-a11y .a-lbl{display:flex;align-items:center;justify-content:space-between;font-size:15px;margin-bottom:12px;color:#16697A}
#tgs-a11y .a-modes{display:flex;gap:10px}
#tgs-a11y .a-mode{width:48px;height:48px;border-radius:8px;border:0;background:#8a9399;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s}
#tgs-a11y .a-mode:hover{background:#489FB5}
#tgs-a11y .a-mode.on{background:#16697A}
#tgs-a11y .a-range{position:relative;padding-bottom:30px}
#tgs-a11y input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:3px;background:linear-gradient(to right,#16697A var(--p),#e5edef var(--p));outline:none;margin:8px 0;cursor:pointer}
#tgs-a11y input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;border:4px solid #16697A;cursor:pointer}
#tgs-a11y input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fff;border:4px solid #16697A;cursor:pointer}
#tgs-a11y .a-bub{position:absolute;bottom:0;transform:translateX(-50%);background:#5f6b70;color:#fff;font-size:12px;padding:3px 7px;border-radius:4px;white-space:nowrap}
#tgs-a11y .a-help{width:26px;height:26px;border-radius:5px;background:#16697A;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;cursor:help;position:relative}
#tgs-a11y .a-help .a-tip{display:none;position:absolute;right:0;top:32px;width:240px;background:#16697A;color:#fff;font-weight:400;font-size:13px;line-height:1.4;padding:10px 12px;border-radius:6px;z-index:2;text-align:left}
#tgs-a11y .a-help:hover .a-tip,#tgs-a11y .a-help:focus .a-tip{display:block}
#tgs-a11y .a-chk{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:15px;user-select:none}
#tgs-a11y .a-chk input{width:20px;height:20px;accent-color:#16697A;cursor:pointer;margin:0}
#tgs-a11y .a-wide{width:100%;padding:13px;border:1.5px solid #16697A;border-radius:6px;background:#fff;color:#16697A;font-weight:600;font-size:15px;cursor:pointer;transition:all .2s}
#tgs-a11y .a-wide:hover{background:#16697A;color:#fff}
#tgs-a11y .a-seg{display:grid;grid-template-columns:repeat(3,1fr);background:#f1f5f6;border-radius:8px;padding:4px;gap:4px}
#tgs-a11y .a-seg button{border:0;background:none;padding:9px 4px;border-radius:6px;color:#4b6168;font-size:14px;cursor:pointer;transition:all .2s}
#tgs-a11y .a-seg button.on{background:#fff;color:#16697A;font-weight:600;box-shadow:0 1px 4px rgba(0,0,0,.12)}
#tgs-a11y .a-reset{width:100%;margin-top:20px;padding:13px;border:0;border-radius:6px;background:#8a9399;color:#fff;font-weight:600;font-size:15px;cursor:pointer}
#tgs-a11y .a-reset:hover{background:#16697A}
#tgs-a11y-read{position:fixed;inset:0;z-index:2147483003;background:#fdfbf7;overflow-y:auto;display:none}
#tgs-a11y-read.on{display:block}
#tgs-a11y-read .r-bar{position:sticky;top:0;display:flex;justify-content:flex-end;padding:14px 20px;background:#fdfbf7;border-bottom:1px solid #eee}
#tgs-a11y-read .r-bar button{padding:10px 18px;border:0;border-radius:6px;background:#16697A;color:#fff;font-size:15px;font-weight:600;cursor:pointer}
#tgs-a11y-read article{max-width:720px;margin:0 auto;padding:32px 22px 80px;color:#1f2a2e;font-family:Georgia,serif;font-size:21px;line-height:1.8}
#tgs-a11y-read h1,#tgs-a11y-read h2,#tgs-a11y-read h3{font-family:Georgia,serif;color:#16697A;line-height:1.3;margin:1.4em 0 .5em}
#tgs-a11y-read h1{font-size:1.8em;margin-top:0}#tgs-a11y-read h2{font-size:1.4em}#tgs-a11y-read h3{font-size:1.15em}
#tgs-a11y-read p,#tgs-a11y-read li{margin:0 0 .9em}
#tgs-a11y-mask{position:fixed;inset:0;z-index:2147482999;pointer-events:none;display:none}
#tgs-a11y-mask.on{display:block}
#tgs-a11y-mask div{position:absolute;left:0;right:0;background:rgba(0,0,0,.6)}
.tgs-a11y-speaking{outline:3px solid #FFA62B !important;outline-offset:2px;background:rgba(255,166,43,.12) !important}
html.a11y-contrast{filter:invert(1) hue-rotate(180deg);background:#fff}
html.a11y-contrast :is(img,video,picture,iframe,[style*="background-image"]):not(#tgs-a11y *),html.a11y-contrast :is(#tgs-a11y-btn,#tgs-a11y-panel,#tgs-a11y-read,#tgs-a11y-mask){filter:invert(1) hue-rotate(180deg)}
html.a11y-gray{filter:grayscale(1)}
html.a11y-noimg body :is(img,picture,video,iframe)${NOT}{visibility:hidden !important}
html.a11y-noimg body *${NOT}{background-image:none !important}
html.a11y-lh1 body ${TXT}${NOT}{line-height:1.9 !important}
html.a11y-lh2 body ${TXT}${NOT}{line-height:2.4 !important}
html.a11y-ws1 body ${TXT}${NOT}{word-spacing:.18em !important}
html.a11y-ws2 body ${TXT}${NOT}{word-spacing:.36em !important}
html.a11y-ls1 body ${TXT}${NOT}{letter-spacing:.06em !important}
html.a11y-ls2 body ${TXT}${NOT}{letter-spacing:.12em !important}
`;
    const st = document.createElement("style");
    st.id = "tgs-a11y-css";
    st.textContent = css;
    document.head.appendChild(st);

    // ── Применить настройки к странице ──
    function apply() {
        const h = document.documentElement;
        ["contrast", "gray", "noimg"].forEach((m) => h.classList.toggle("a11y-" + m, S.mode === m));
        ["lh", "ws", "ls"].forEach((k) => { h.classList.toggle("a11y-" + k + "1", S[k] === 1); h.classList.toggle("a11y-" + k + "2", S[k] === 2); });
        h.style.fontSize = FONT[S.font] === 100 ? "" : FONT[S.font] + "%";
        if (document.body) document.body.style.zoom = SCALE[S.scale] === 100 ? "" : SCALE[S.scale] / 100;
        mask.classList.toggle("on", !!S.focus);
        if (!S.narrator) stopSpeech();
    }

    // ── Иконки ──
    const svg = (p, sz) => '<svg width="' + (sz || 24) + '" height="' + (sz || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
    const IC = {
        a11y: svg('<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5"/><path d="M12 10v5"/><path d="M9 21l3-6 3 6"/>', 28),
        x: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
        normal: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
        contrast: svg('<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'),
        gray: svg('<path d="M12 2.7s-6.5 7.2-6.5 11.8a6.5 6.5 0 0 0 13 0C18.5 9.9 12 2.7 12 2.7z"/><path d="M12 21V9" />'),
        noimg: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/><path d="M3 3l18 18"/>')
    };

    // ── Разметка ──
    const root = document.createElement("div");
    root.id = "tgs-a11y";
    const mask = document.createElement("div");
    mask.id = "tgs-a11y-mask";
    mask.innerHTML = "<div></div><div></div>";
    const reader = document.createElement("div");
    reader.id = "tgs-a11y-read";
    reader.setAttribute("role", "dialog");

    function seg(key) {
        return '<div class="a-sec"><div class="a-lbl">' + t(key) + '</div><div class="a-seg" data-seg="' + key + '">' +
            [0, 1, 2].map((v) => '<button type="button" data-v="' + v + '" class="' + (S[key] === v ? "on" : "") + '">' + t("s" + v) + "</button>").join("") + "</div></div>";
    }
    function range(key, arr) {
        return '<div class="a-sec"><div class="a-lbl">' + t(key) + '</div><div class="a-range"><input type="range" min="0" max="' + (arr.length - 1) + '" step="1" value="' + S[key] + '" data-range="' + key + '" aria-label="' + t(key) + '"><span class="a-bub"></span></div></div>';
    }
    function render() {
        const modes = ["normal", "contrast", "gray", "noimg"];
        root.innerHTML =
            '<button type="button" id="tgs-a11y-btn" aria-label="' + t("open") + '" title="' + t("open") + '">' + IC.a11y + "</button>" +
            '<div id="tgs-a11y-ov"></div>' +
            '<aside id="tgs-a11y-panel" role="dialog" aria-modal="true" aria-label="' + t("title") + '">' +
            '<div class="a-head"><button type="button" class="a-x" data-close aria-label="' + t("close") + '">' + IC.x + "</button><h2>" + t("title") + '</h2><span style="width:36px"></span></div>' +
            '<div class="a-body">' +
            '<div class="a-sec"><div class="a-modes">' + modes.map((m) => '<button type="button" class="a-mode' + (S.mode === m ? " on" : "") + '" data-mode="' + m + '" aria-pressed="' + (S.mode === m) + '" aria-label="' + t("m_" + m) + '" title="' + t("m_" + m) + '">' + IC[m] + "</button>").join("") + "</div></div>" +
            range("font", FONT) + range("scale", SCALE) +
            '<div class="a-sec"><div class="a-lbl">' + t("narrator") + '<span class="a-help" tabindex="0">?<span class="a-tip">' + t("narrator_help") + "</span></span></div>" +
            '<label class="a-chk"><input type="checkbox" data-chk="narrator"' + (S.narrator ? " checked" : "") + "> " + t("enable") + "</label></div>" +
            '<div class="a-sec"><button type="button" class="a-wide" data-reading>' + t("reading") + "</button></div>" +
            seg("lh") + seg("ws") + seg("ls") +
            '<div class="a-sec"><div class="a-lbl">' + t("focus") + '</div><label class="a-chk"><input type="checkbox" data-chk="focus"' + (S.focus ? " checked" : "") + "> " + t("enable") + "</label></div>" +
            '<button type="button" class="a-reset" data-reset>' + t("reset") + "</button>" +
            "</div></aside>";
        root.querySelectorAll("[data-range]").forEach(updRange);
        if (isOpen) root.classList.add("open");
    }
    function updRange(inp) {
        const key = inp.dataset.range, arr = key === "font" ? FONT : SCALE;
        const pct = (inp.value / inp.max) * 100;
        inp.style.setProperty("--p", pct + "%");
        const bub = inp.parentNode.querySelector(".a-bub");
        bub.textContent = arr[inp.value] + "%";
        bub.style.left = "calc(" + pct + "% + " + (10 - pct * 0.2) + "px)";
    }

    let isOpen = false;
    function open() { isOpen = true; render(); root.classList.add("open"); setTimeout(() => { const x = root.querySelector("[data-close]"); if (x) x.focus(); }, 50); }
    function close() { isOpen = false; root.classList.remove("open"); const b = document.getElementById("tgs-a11y-btn"); if (b) b.focus(); }

    root.addEventListener("click", (e) => {
        const el = e.target.closest("button, #tgs-a11y-ov");
        if (!el) return;
        if (el.id === "tgs-a11y-btn") return isOpen ? close() : open();
        if (el.id === "tgs-a11y-ov" || el.hasAttribute("data-close")) return close();
        if (el.dataset.mode) { S.mode = el.dataset.mode; save(); apply(); render(); return; }
        if (el.hasAttribute("data-reading")) { close(); openReader(); return; }
        if (el.hasAttribute("data-reset")) { S = Object.assign({}, DEF); save(); apply(); render(); return; }
        const sg = el.closest("[data-seg]");
        if (sg) { S[sg.dataset.seg] = +el.dataset.v; save(); apply(); render(); }
    });
    root.addEventListener("input", (e) => {
        const r = e.target.closest("[data-range]");
        if (r) { S[r.dataset.range] = +r.value; save(); apply(); updRange(r); }
    });
    root.addEventListener("change", (e) => {
        const c = e.target.closest("[data-chk]");
        if (!c) return;
        S[c.dataset.chk] = c.checked;
        if (c.dataset.chk === "narrator" && c.checked && !("speechSynthesis" in window)) { alert(t("no_speech")); S.narrator = false; c.checked = false; }
        save(); apply();
        if (c.dataset.chk === "narrator" && S.narrator) speak(t("narrator_help"));
    });
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        if (reader.classList.contains("on")) closeReader(); else if (isOpen) close();
    });

    // ── Режим чтения ──
    function openReader() {
        const src = document.querySelector("main") || document.body;
        const seen = new Set();
        let html = "";
        src.querySelectorAll("h1,h2,h3,h4,p,li,blockquote,figcaption").forEach((el) => {
            if (el.closest("nav,footer,header nav,#tgs-a11y,#tgs-quick,form,[aria-hidden=true]")) return;
            if (!el.offsetParent && getComputedStyle(el).position !== "fixed") return;
            if (el.tagName !== "LI" && el.querySelector("p,li,h1,h2,h3,h4")) return;
            const txt = (el.innerText || "").replace(/\s+/g, " ").trim();
            if (txt.length < 2 || seen.has(txt)) return;
            seen.add(txt);
            const tag = /^H[1-4]$/.test(el.tagName) ? (el.tagName === "H4" ? "h3" : el.tagName.toLowerCase()) : el.tagName === "LI" ? "li" : "p";
            const esc = txt.replace(/&/g, "&amp;").replace(/</g, "&lt;");
            html += tag === "li" ? "<ul><li>" + esc + "</li></ul>" : "<" + tag + ">" + esc + "</" + tag + ">";
        });
        reader.innerHTML = '<div class="r-bar"><button type="button" data-rclose>' + t("reading_close") + " ✕</button></div><article>" + (html || "<p>" + document.title + "</p>") + "</article>";
        reader.querySelector("[data-rclose]").addEventListener("click", closeReader);
        reader.classList.add("on");
        document.documentElement.style.overflow = "hidden";
        reader.scrollTop = 0;
        reader.querySelector("[data-rclose]").focus();
    }
    function closeReader() { reader.classList.remove("on"); document.documentElement.style.overflow = ""; }

    // ── Экранный диктор ──
    let hoverTimer = null, lastEl = null, lastSpoken = "";
    function stopSpeech() {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        if (lastEl) lastEl.classList.remove("tgs-a11y-speaking");
        lastEl = null; lastSpoken = "";
    }
    function speak(text, el) {
        if (!("speechSynthesis" in window) || !text) return;
        text = text.replace(/\s+/g, " ").trim().slice(0, 600);
        if (!text || text === lastSpoken) return;
        window.speechSynthesis.cancel();
        if (lastEl) lastEl.classList.remove("tgs-a11y-speaking");
        const u = new SpeechSynthesisUtterance(text);
        const code = VOICE[lang()] || "en-US";
        u.lang = code;
        const v = window.speechSynthesis.getVoices().find((x) => x.lang && x.lang.replace("_", "-").toLowerCase().indexOf(code.slice(0, 2)) === 0);
        if (v) u.voice = v;
        u.rate = 0.95;
        lastSpoken = text;
        if (el) { lastEl = el; el.classList.add("tgs-a11y-speaking"); }
        u.onend = () => { if (el) el.classList.remove("tgs-a11y-speaking"); };
        window.speechSynthesis.speak(u);
    }
    const READABLE = "h1,h2,h3,h4,h5,h6,p,li,a,button,label,figcaption,blockquote,td,th,img[alt]";
    document.addEventListener("mouseover", (e) => {
        if (!S.narrator) return;
        const el = e.target.closest && e.target.closest(READABLE);
        clearTimeout(hoverTimer);
        if (!el || el.closest("#tgs-a11y-panel")) return;
        hoverTimer = setTimeout(() => {
            const txt = el.tagName === "IMG" ? el.alt : (el.innerText || el.getAttribute("aria-label") || "");
            speak(txt, el);
        }, 450);
    });
    document.addEventListener("mouseup", () => {
        if (!S.narrator) return;
        const sel = String(window.getSelection ? window.getSelection() : "").trim();
        if (sel.length > 1) { lastSpoken = ""; speak(sel); }
    });
    document.addEventListener("focusin", (e) => {
        if (!S.narrator || e.target.closest("#tgs-a11y-panel")) return;
        const el = e.target;
        speak(el.innerText || el.getAttribute("aria-label") || el.placeholder || el.value || "", el);
    });
    if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = () => {};

    // ── Концентрация: светлая полоса вокруг курсора ──
    function moveMask(y) {
        const band = 110;
        mask.firstChild.style.cssText = "top:0;height:" + Math.max(0, y - band / 2) + "px";
        mask.lastChild.style.cssText = "top:" + (y + band / 2) + "px;bottom:0";
    }
    document.addEventListener("mousemove", (e) => { if (S.focus) moveMask(e.clientY); }, { passive: true });
    document.addEventListener("touchmove", (e) => { if (S.focus && e.touches[0]) moveMask(e.touches[0].clientY); }, { passive: true });
    moveMask(window.innerHeight / 3);

    // ── Запуск ──
    function mount() {
        render();
        document.documentElement.appendChild(mask);
        document.documentElement.appendChild(reader);
        document.documentElement.appendChild(root);
        apply();
        // Смена языка на сайте → перевести панель
        new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
