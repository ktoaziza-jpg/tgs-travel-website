// tgs-translate.js — автоперевод тура с русского на EN/FR/DE/TR и поиск координат городов.
// Используется админкой. Тот же алгоритм повторён в Telegram-боте (supabase/functions/telegram-bot).
(function () {
    const TARGETS = ["en", "fr", "de", "tr"];
    const SEP = "\n";

    async function gtx(text, from, to) {
        const url = "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=" + from + "&tl=" + to;
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: "q=" + encodeURIComponent(text)
        });
        if (!res.ok) throw new Error("translate http " + res.status);
        const data = await res.json();
        return (data[0] || []).map((p) => p[0] || "").join("");
    }

    // Перевести массив строк (пачками, с запасным вариантом по одной)
    async function translateList(list, from, to) {
        const out = new Array(list.length);
        const clean = list.map((s) => String(s).replace(/\s*\n+\s*/g, " ").trim());
        let i = 0;
        while (i < clean.length) {
            let j = i, len = 0;
            while (j < clean.length && (len + clean[j].length < 3500 || j === i)) { len += clean[j].length + 1; j++; }
            const chunk = clean.slice(i, j);
            let parts = null;
            try {
                const tr = await gtx(chunk.join(SEP), from, to);
                parts = tr.split(/\n/).map((s) => s.trim());
                if (parts.length !== chunk.length) parts = null;
            } catch (e) { parts = null; }
            if (!parts) {
                parts = [];
                for (const s of chunk) {
                    try { parts.push(s ? (await gtx(s, from, to)).trim() : ""); } catch (e) { parts.push(s); }
                }
            }
            parts.forEach((p, k) => (out[i + k] = p));
            i = j;
        }
        return out;
    }

    // Собрать все строки объекта (с путями) и вернуть функцию сборки обратно
    function flatten(obj) {
        const paths = [], values = [];
        (function walk(v, path) {
            if (typeof v === "string") { if (v.trim()) { paths.push(path); values.push(v); } }
            else if (Array.isArray(v)) v.forEach((x, i) => walk(x, path.concat(i)));
            else if (v && typeof v === "object") Object.keys(v).forEach((k) => walk(v[k], path.concat(k)));
        })(obj, []);
        return { paths, values };
    }
    function setPath(obj, path, value) {
        let o = obj;
        for (let i = 0; i < path.length - 1; i++) o = o[path[i]];
        o[path[path.length - 1]] = value;
    }

    function getPath(obj, path) {
        let o = obj;
        for (const k of path) { if (o == null) return undefined; o = o[k]; }
        return o;
    }

    // ru-контент → { en, fr, de, tr }.
    // prev — прежний контент тура: тексты, которые не менялись в русской версии,
    // берутся из прежних переводов (ручные правки переводов не теряются).
    async function translateContent(ru, onProgress, prev) {
        const { paths, values } = flatten(ru);
        const result = {};
        let translated = 0;
        for (const lang of TARGETS) {
            const copy = JSON.parse(JSON.stringify(ru));
            const need = [], needIdx = [];
            paths.forEach((p, i) => {
                const same = prev && prev.ru && getPath(prev.ru, p) === values[i];
                const old = prev && prev[lang] ? getPath(prev[lang], p) : undefined;
                if (same && typeof old === "string" && old.trim()) setPath(copy, p, old);
                else { need.push(values[i]); needIdx.push(i); }
            });
            if (need.length) {
                if (onProgress) onProgress(lang);
                const tr = await translateList(need, "ru", lang);
                needIdx.forEach((i, k) => setPath(copy, paths[i], tr[k] || values[i]));
                translated += need.length;
            }
            result[lang] = copy;
        }
        result._translated = translated;
        return result;
    }

    // Город → { name, lat, lng, names{ru,en,fr,de,tr} }
    async function geocode(name) {
        const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&namedetails=1&accept-language=ru&q=" + encodeURIComponent(name);
        const res = await fetch(url);
        const data = await res.json();
        if (!data || !data[0]) return null;
        const d = data[0], nd = d.namedetails || {};
        const names = { ru: name };
        ["en", "fr", "de", "tr"].forEach((l) => { names[l] = nd["name:" + l] || nd["name:en"] || nd.name || name; });
        return { name, lat: Number(d.lat), lng: Number(d.lon), names };
    }

    window.TGSTranslate = { translateContent, translateList, geocode, TARGETS };
})();
