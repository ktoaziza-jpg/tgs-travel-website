// TGS Travel — Telegram-бот для админов (Supabase Edge Function "telegram-bot")
//
// Секреты (Edge Functions → Secrets):
//   TELEGRAM_BOT_TOKEN       — токен от @BotFather
//   TELEGRAM_WEBHOOK_SECRET  — любая длинная случайная строка (латиница/цифры)
//   TGS_SECRET_KEY           — секретный ключ проекта (sb_secret_...), API Keys → Secret keys
// SUPABASE_URL Supabase подставляет сам.
// В настройках функции выключить "Verify JWT" (Telegram не присылает JWT).
//
// Эта же функция принимает Database Webhook о новых заявках/клиентах
// (заголовок X-Telegram-Bot-Api-Secret-Token = TELEGRAM_WEBHOOK_SECRET).

import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") ?? "";
const SECRET = Deno.env.get("TELEGRAM_WEBHOOK_SECRET") ?? "";
const SITE = "https://tgstraveluz.com";
const CASHBACK = 5;
const db = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("TGS_SECRET_KEY") ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false } },
);

// ───────────── Telegram API ─────────────
async function tg(method: string, body: Record<string, unknown>) {
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await res.json().catch(() => ({}));
  if (!j.ok) console.error("tg error", method, JSON.stringify(j));
  return j;
}
const send = (chat_id: number, text: string, extra: Record<string, unknown> = {}) =>
  tg("sendMessage", { chat_id, text, parse_mode: "HTML", disable_web_page_preview: true, ...extra });
const h = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const money = (n: unknown) => "$" + Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });
const kb = (rows: { text: string; data?: string; url?: string }[][]) => ({
  reply_markup: { inline_keyboard: rows.map((r) => r.map((b) => (b.url ? { text: b.text, url: b.url } : { text: b.text, callback_data: b.data }))) },
});

async function isAdmin(id: number) {
  const { data } = await db.from("telegram_admins").select("tg_id").eq("tg_id", id).maybeSingle();
  return !!data;
}
async function adminIds(): Promise<number[]> {
  const { data } = await db.from("telegram_admins").select("tg_id");
  return (data ?? []).map((a) => Number(a.tg_id));
}

// ───────────── Сессия мастера /newtour ─────────────
type Draft = {
  step: string;
  title?: string; route?: string[]; price?: number; duration?: number | null;
  group?: string | null; discount?: string | null; short?: string; about?: string;
  days?: { title: string; items: string[] }[]; photos?: string[];
};
async function getS(id: number): Promise<Draft | null> {
  const { data } = await db.from("bot_sessions").select("state").eq("tg_id", id).maybeSingle();
  return data?.state?.step ? (data.state as Draft) : null;
}
const setS = (id: number, state: Draft | Record<string, never>) =>
  db.from("bot_sessions").upsert({ tg_id: id, state, updated_at: new Date().toISOString() });

const STEPS: Record<string, string> = {
  title: "1/10. Как называется тур?\n<i>Например: Путешествие на Восток</i>",
  route: "2/10. Города маршрута по порядку, через запятую.\n<i>Например: Ташкент, Самарканд, Бухара</i>",
  price: "3/10. Цена «от», в долларах. Только число.\n<i>Например: 899</i>",
  duration: "4/10. Сколько дней длится тур? Число, или /skip",
  group: "5/10. Размер группы.\n<i>Например: 2-8</i>  — или /skip",
  discount: "6/10. Скидка.\n<i>Например: -15%</i>  — или /skip",
  short: "7/10. Короткое описание для карточки (1 предложение).",
  about: "8/10. Описание тура (абзац о том, чего ждать в поездке).",
  days: "9/10. Программа по дням.\nОтправляйте <b>каждый день отдельным сообщением</b>:\nпервая строка — заголовок, следующие строки — пункты.\n\n<i>ДЕНЬ 1: Прибытие в Ташкент\nВстреча в аэропорту\nТрансфер в отель\nНочь в Ташкенте</i>\n\nКогда все дни отправлены — /done",
  photos: "10/10. Пришлите фото (как фото, не файлом).\nПервое — <b>обложка</b>, второе — большое фото под шапкой, ещё два — к описанию городов.\nКогда закончите — /done",
};
const ORDER = ["title", "route", "price", "duration", "group", "discount", "short", "about", "days", "photos", "confirm"];
const nextStep = (s: string) => ORDER[ORDER.indexOf(s) + 1];

function preview(d: Draft) {
  return `<b>Проверьте тур:</b>\n\n` +
    `<b>${h(d.title)}</b>\n` +
    `📍 ${h((d.route ?? []).join(", "))}\n` +
    `💵 от ${money(d.price)}` + (d.duration ? ` · ${d.duration} дн.` : "") + (d.group ? ` · группа ${h(d.group)}` : "") + (d.discount ? ` · скидка ${h(d.discount)}` : "") + "\n" +
    `📝 ${h(d.short)}\n\n` +
    `Дней в программе: ${(d.days ?? []).length}\nФото: ${(d.photos ?? []).length}\n\n` +
    `После публикации тур переведётся на EN/FR/DE/TR и появится на сайте. Остальные блоки (Для кого? Почему? FAQ и т.д.) можно дополнить в админке.`;
}

async function askStep(chat: number, d: Draft) {
  if (d.step === "confirm") {
    return send(chat, preview(d), kb([[{ text: "✅ Опубликовать", data: "nt:publish" }, { text: "💾 Черновик", data: "nt:draft" }], [{ text: "❌ Отменить", data: "nt:cancel" }]]));
  }
  return send(chat, STEPS[d.step]);
}

async function handleWizard(chat: number, d: Draft, msg: any) {
  const text: string = (msg.text ?? msg.caption ?? "").trim();
  const skip = text === "/skip";
  const done = text === "/done";
  switch (d.step) {
    case "title": if (!text) return send(chat, "Напишите название текстом."); d.title = text; break;
    case "route": {
      const r = text.split(",").map((s) => s.trim()).filter(Boolean);
      if (!r.length) return send(chat, "Напишите города через запятую.");
      d.route = r; break;
    }
    case "price": {
      const p = Number(text.replace(/[^\d.,]/g, "").replace(",", "."));
      if (!p) return send(chat, "Нужна цена числом, например 899");
      d.price = p; break;
    }
    case "duration": d.duration = skip ? null : (parseInt(text, 10) || null); break;
    case "group": d.group = skip ? null : text; break;
    case "discount": d.discount = skip ? null : text; break;
    case "short": if (!text) return send(chat, "Напишите описание текстом."); d.short = text; break;
    case "about": if (!text) return send(chat, "Напишите описание текстом."); d.about = text; break;
    case "days": {
      if (done) {
        if (!(d.days ?? []).length) return send(chat, "Добавьте хотя бы один день.");
        break;
      }
      const ls = text.split("\n").map((s) => s.replace(/^[-•–]\s*/, "").trim()).filter(Boolean);
      if (!ls.length) return send(chat, "Отправьте день текстом: заголовок и пункты с новой строки.");
      d.days = [...(d.days ?? []), { title: ls[0], items: ls.slice(1) }];
      await setS(chat, d);
      return send(chat, `✔️ День ${d.days.length} добавлен. Отправьте следующий или /done`);
    }
    case "photos": {
      if (done) {
        if (!(d.photos ?? []).length) return send(chat, "Нужна хотя бы одна фотография — обложка.");
        break;
      }
      if (!msg.photo) return send(chat, "Пришлите фото (как фото) или /done");
      const best = msg.photo[msg.photo.length - 1];
      d.photos = [...(d.photos ?? []), best.file_id].slice(0, 4);
      await setS(chat, d);
      return send(chat, `📷 Фото ${d.photos.length} получено` + (d.photos.length === 1 ? " (обложка)" : "") + ". Ещё фото или /done");
    }
    default: return;
  }
  d.step = nextStep(d.step);
  await setS(chat, d);
  return askStep(chat, d);
}

// ───────────── Перевод и геокодинг ─────────────
async function gtx(text: string, to: string) {
  const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=ru&tl=${to}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: "q=" + encodeURIComponent(text),
  });
  const data = await res.json();
  return (data[0] ?? []).map((p: any[]) => p[0] ?? "").join("");
}
async function translateList(list: string[], to: string) {
  const clean = list.map((s) => s.replace(/\s*\n+\s*/g, " ").trim());
  const out: string[] = [];
  let i = 0;
  while (i < clean.length) {
    let j = i, len = 0;
    while (j < clean.length && (len + clean[j].length < 3500 || j === i)) { len += clean[j].length + 1; j++; }
    const chunk = clean.slice(i, j);
    let parts: string[] | null = null;
    try {
      parts = (await gtx(chunk.join("\n"), to)).split("\n").map((s) => s.trim());
      if (parts.length !== chunk.length) parts = null;
    } catch { parts = null; }
    if (!parts) {
      parts = [];
      for (const s of chunk) { try { parts.push((await gtx(s, to)).trim()); } catch { parts.push(s); } }
    }
    out.push(...parts);
    i = j;
  }
  return out;
}
async function translateContent(ru: Record<string, unknown>) {
  const paths: (string | number)[][] = [], values: string[] = [];
  (function walk(v: unknown, p: (string | number)[]) {
    if (typeof v === "string") { if (v.trim()) { paths.push(p); values.push(v); } }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, [...p, i]));
    else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walk(x, [...p, k]));
  })(ru, []);
  const result: Record<string, unknown> = { ru };
  for (const lang of ["en", "fr", "de", "tr"]) {
    const copy = structuredClone(ru);
    const tr = await translateList(values, lang);
    paths.forEach((p, i) => {
      let o: any = copy;
      for (let k = 0; k < p.length - 1; k++) o = o[p[k]];
      o[p[p.length - 1]] = tr[i] || values[i];
    });
    result[lang] = copy;
  }
  return result;
}
async function geocode(name: string) {
  const res = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&namedetails=1&accept-language=ru&q=${encodeURIComponent(name)}`,
    { headers: { "User-Agent": "TGS-Travel-Bot/1.0 (tgstraveluz.com)" } });
  const data = await res.json().catch(() => []);
  if (!data?.[0]) return null;
  const nd = data[0].namedetails ?? {};
  const names: Record<string, string> = { ru: name };
  for (const l of ["en", "fr", "de", "tr"]) names[l] = nd["name:" + l] || nd["name:en"] || nd.name || name;
  return { name, lat: Number(data[0].lat), lng: Number(data[0].lon), names };
}
function slugify(s: string) {
  const m: Record<string, string> = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya" };
  return s.toLowerCase().split("").map((c) => m[c] ?? c).join("").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "tour";
}

// Фото из Telegram → хранилище сайта
async function savePhoto(fileId: string, slug: string) {
  const f = await tg("getFile", { file_id: fileId });
  const path = f?.result?.file_path;
  if (!path) return null;
  const bin = await (await fetch(`https://api.telegram.org/file/bot${TOKEN}/${path}`)).arrayBuffer();
  const key = `tours/${slug}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
  const { error } = await db.storage.from("tour-images").upload(key, bin, { contentType: "image/jpeg" });
  if (error) { console.error(error); return null; }
  return db.storage.from("tour-images").getPublicUrl(key).data.publicUrl;
}

async function publishDraft(chat: number, d: Draft, status: "published" | "draft") {
  await send(chat, "⏳ Сохраняю тур: загружаю фото, ищу города на карте и перевожу на 4 языка. Это займёт около минуты…");
  try {
    let slug = slugify(d.title!);
    const { data: exists } = await db.from("tours").select("id").eq("slug", slug).maybeSingle();
    if (exists) slug = slug + "-" + Date.now().toString(36).slice(-4);

    const photos: string[] = [];
    for (const id of d.photos ?? []) { const u = await savePhoto(id, slug); if (u) photos.push(u); }

    const route = [];
    for (const name of d.route ?? []) {
      const s = await geocode(name);
      if (s) route.push(s);
      await new Promise((r) => setTimeout(r, 1100));
    }

    const ru = {
      title: d.title, cities_line: (d.route ?? []).join(", "), short_desc: d.short,
      where_p: d.about, where_list: (d.route ?? []).slice(0, 4),
      join_title: d.title, join_p: d.about,
      days: d.days ?? [],
    };
    const content = await translateContent(ru);

    const { error } = await db.from("tours").insert({
      slug, status, category: "uzbekistan", price: d.price, duration_days: d.duration ?? null,
      group_size: d.group ?? null, discount: d.discount ?? null,
      cover_image: photos[0] ?? null, main_image: photos[1] ?? null, gallery: photos.slice(2),
      route, content,
    });
    if (error) throw error;
    await setS(chat, {});
    const url = `${SITE}/tour.html?t=${slug}`;
    await send(chat, status === "published"
      ? `✅ Тур <b>${h(d.title)}</b> опубликован!\n${url}\n\nДополнить блоки «Для кого?», «Почему?», FAQ и фото можно в админке: ${SITE}/admin.html`
      : `💾 Тур <b>${h(d.title)}</b> сохранён как черновик. Опубликовать: /tours или в админке ${SITE}/admin.html`,
      kb([[{ text: "Открыть тур", url }]]));
  } catch (e) {
    console.error(e);
    d.step = "confirm";
    await setS(chat, d);
    await send(chat, "❌ Не получилось сохранить тур: " + h((e as Error).message ?? e) + "\nПопробуйте ещё раз:", kb([[{ text: "✅ Опубликовать", data: "nt:publish" }, { text: "❌ Отменить", data: "nt:cancel" }]]));
  }
}

// ───────────── Списки ─────────────
const BST: Record<string, string> = { new: "🆕 Новая", confirmed: "☑️ Подтверждена", paid: "💰 Оплачена", cancelled: "✖️ Отменена" };

async function bookingText(b: any) {
  const { data: p } = b.user_id ? await db.from("profiles").select("full_name,phone,telegram,email,bonus_balance").eq("id", b.user_id).maybeSingle() : { data: null };
  return `<b>Заявка</b> · ${BST[b.status] ?? b.status}\n` +
    `🧭 ${h(b.tour_title)}\n` +
    `👤 ${h(p?.full_name ?? "—")}\n📞 ${h(p?.phone ?? "—")}` + (p?.telegram ? `  ✈️ ${h(p.telegram)}` : "") + (p?.email ? `\n✉️ ${h(p.email)}` : "") + "\n" +
    `👥 ${b.people} чел.` + (b.travel_date ? ` · 📅 ${b.travel_date}` : "") + "\n" +
    `💵 К оплате: <b>${money(b.total_price - b.bonus_used)}</b>` + (b.bonus_used > 0 ? ` (из ${money(b.total_price)}, ${money(b.bonus_used)} бонусами)` : "") +
    (b.comment ? `\n💬 ${h(b.comment)}` : "");
}
const bookingButtons = (b: any) => kb([[
  ...(b.status === "new" ? [{ text: "☑️ Подтвердить", data: `bk:${b.id}:confirmed` }] : []),
  ...(b.status !== "paid" && b.status !== "cancelled" ? [{ text: "💰 Оплачено", data: `bk:${b.id}:paid` }] : []),
  ...(b.status !== "cancelled" ? [{ text: "✖️ Отменить", data: `bk:${b.id}:cancelled` }] : []),
]].filter((r) => r.length));

async function listOrders(chat: number) {
  const { data } = await db.from("bookings").select("*").in("status", ["new", "confirmed"]).order("created_at", { ascending: false }).limit(10);
  if (!data?.length) return send(chat, "Новых заявок нет 👌");
  for (const b of data) await send(chat, await bookingText(b), bookingButtons(b));
}
async function listClients(chat: number) {
  const { data, count } = await db.from("profiles").select("full_name,phone,telegram,bonus_balance,created_at", { count: "exact" }).order("created_at", { ascending: false }).limit(15);
  if (!data?.length) return send(chat, "Клиентов пока нет.");
  return send(chat, `<b>Клиенты</b> (всего ${count}), последние:\n\n` + data.map((p) =>
    `• <b>${h(p.full_name ?? "—")}</b> ${h(p.phone ?? "")} ${h(p.telegram ?? "")} — бонусы ${money(p.bonus_balance)}`).join("\n") +
    `\n\nВсе клиенты: ${SITE}/admin.html#clients`);
}
async function listTours(chat: number) {
  const { data } = await db.from("tours").select("id,slug,status,price,content").order("created_at", { ascending: false }).limit(20);
  if (!data?.length) return send(chat, "Туров из админки пока нет. Добавить: /newtour");
  for (const t of data) {
    const title = t.content?.ru?.title ?? t.slug;
    const pub = t.status === "published";
    await send(chat, `${pub ? "🟢" : "⚪️"} <b>${h(title)}</b> — ${money(t.price)}\n${SITE}/tour.html?t=${t.slug}`,
      kb([[pub ? { text: "Скрыть с сайта", data: `tr:${t.id}:hidden` } : { text: "Опубликовать", data: `tr:${t.id}:published` }]]));
  }
}

const HELP = "<b>Команды:</b>\n/newtour — добавить тур\n/tours — туры (скрыть/опубликовать)\n/orders — новые заявки\n/clients — клиенты\n/cancel — прервать добавление тура";

// ───────────── Обработка обновлений ─────────────
async function onMessage(msg: any) {
  const chat = msg.chat.id as number;
  const from = msg.from.id as number;
  const text: string = (msg.text ?? "").trim();

  if (text.startsWith("/start") || text === "/id") {
    const admin = await isAdmin(from);
    return send(chat, `Здравствуйте! Ваш Telegram ID: <code>${from}</code>\n\n` +
      (admin ? HELP : "Чтобы получить доступ, передайте этот ID администратору — он добавит вас в админке сайта (вкладка «Telegram-бот»)."));
  }
  if (!(await isAdmin(from))) return send(chat, "Нет доступа. Напишите /start, чтобы узнать свой ID.");

  if (text === "/cancel") { await setS(from, {}); return send(chat, "Добавление тура отменено."); }
  if (text === "/newtour") { const d: Draft = { step: "title" }; await setS(from, d); return send(chat, "Добавляем новый тур! /cancel — отменить.\n\n" + STEPS.title); }
  if (text === "/orders") return listOrders(chat);
  if (text === "/clients") return listClients(chat);
  if (text === "/tours") return listTours(chat);
  if (text === "/help") return send(chat, HELP);

  const d = await getS(from);
  if (d && d.step !== "confirm" && d.step !== "publishing") return handleWizard(chat, d, msg);
  if (d?.step === "confirm") return askStep(chat, d);
  return send(chat, HELP);
}

async function onCallback(cb: any) {
  const from = cb.from.id as number;
  const chat = cb.message.chat.id as number;
  const [kind, a, b] = String(cb.data).split(":");
  if (!(await isAdmin(from))) return tg("answerCallbackQuery", { callback_query_id: cb.id, text: "Нет доступа" });

  if (kind === "nt") {
    const d = await getS(from);
    await tg("answerCallbackQuery", { callback_query_id: cb.id });
    if (!d || d.step !== "confirm") return send(chat, "Этот тур уже обработан. Новый тур: /newtour");
    await tg("editMessageReplyMarkup", { chat_id: chat, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] } });
    if (a === "cancel") { await setS(from, {}); return send(chat, "Отменено."); }
    d.step = "publishing";
    await setS(from, d);
    return publishDraft(chat, d, a === "publish" ? "published" : "draft");
  }
  if (kind === "bk") {
    const { data: bk, error } = await db.from("bookings").update({ status: b }).eq("id", a).select().single();
    if (error) return tg("answerCallbackQuery", { callback_query_id: cb.id, text: "Ошибка: " + error.message, show_alert: true });
    await tg("answerCallbackQuery", { callback_query_id: cb.id, text: b === "paid" ? `Оплачено. Начислен кэшбэк ${money(bk.cashback_amount)}` : "Готово" });
    return tg("editMessageText", { chat_id: chat, message_id: cb.message.message_id, text: await bookingText(bk), parse_mode: "HTML", ...bookingButtons(bk) });
  }
  if (kind === "tr") {
    await db.from("tours").update({ status: b }).eq("id", a);
    await tg("answerCallbackQuery", { callback_query_id: cb.id, text: b === "published" ? "Опубликован" : "Скрыт" });
    return tg("editMessageReplyMarkup", { chat_id: chat, message_id: cb.message.message_id,
      ...kb([[b === "published" ? { text: "Скрыть с сайта", data: `tr:${a}:hidden` } : { text: "Опубликовать", data: `tr:${a}:published` }]]) });
  }
  return tg("answerCallbackQuery", { callback_query_id: cb.id });
}

// Database Webhook: новая заявка / новый клиент → уведомление админам
async function onDbEvent(ev: any) {
  if (ev.type !== "INSERT") return;
  const ids = await adminIds();
  if (ev.table === "bookings") {
    const text = "🔔 " + (await bookingText(ev.record));
    for (const id of ids) await send(id, text, bookingButtons(ev.record));
  } else if (ev.table === "profiles") {
    const p = ev.record;
    for (const id of ids) await send(id, `👤 Новый клиент: <b>${h(p.full_name ?? "—")}</b> ${h(p.phone ?? "")} ${h(p.telegram ?? "")}\n${h(p.email ?? "")}`);
  }
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("ok");
  if (!SECRET || req.headers.get("x-telegram-bot-api-secret-token") !== SECRET) return new Response("forbidden", { status: 403 });
  const body = await req.json().catch(() => null);
  if (!body) return new Response("bad request", { status: 400 });

  const work = (async () => {
    try {
      if (body.message) await onMessage(body.message);
      else if (body.callback_query) await onCallback(body.callback_query);
      else if (body.table && body.type) await onDbEvent(body);
    } catch (e) { console.error(e); }
  })();

  // Отвечаем Telegram сразу, долгую работу (перевод, фото) доделываем в фоне
  // @ts-ignore EdgeRuntime есть в Supabase Edge Functions
  if (typeof EdgeRuntime !== "undefined") { EdgeRuntime.waitUntil(work); } else { await work; }
  return new Response("ok");
});
