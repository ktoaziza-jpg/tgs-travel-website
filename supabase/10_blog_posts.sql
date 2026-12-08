-- Две статьи в блог (5 языков): электронная виза Туркменистана и 2027 — Год устойчивого туризма.
-- Запустить один раз в Supabase → SQL Editor. Можно повторно — статьи обновятся, а не задвоятся.
-- После запуска статьи сразу видны на сайте (раздел «Блог») и их можно править в админке → «Блог».
-- Фото лежат на сайте в папке img/blog — они появятся после Commit + Push в GitHub Desktop.

insert into public.posts (slug, status, cover_image, published_at, content)
values (
'turkmenistan-e-visa',
'published',
'https://tgstraveluz.com/img/blog/darvaza.jpg',
'2026-12-08 10:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$Туркменистан запустил электронную визу: подаёте документы — мы присылаем готовую визу$t$,
'excerpt', $t$С 1 октября 2026 года в Туркменистан можно въехать по электронной визе. Никаких бумажных приглашений и поездок в посольство — TGS Travel оформит всё за вас.$t$,
'body', $t$Туркменистан — одна из самых закрытых и загадочных стран Центральной Азии. Мраморный Ашхабад, горящий кратер Дарваза посреди пустыни Каракумы, руины древнего Мерва и Куня-Ургенча. Попасть сюда всегда было непросто: бумажное приглашение, долгое ожидание, виза на границе. Теперь всё стало заметно проще.

## Что изменилось
С 1 октября 2026 года Государственная миграционная служба Туркменистана выдаёт электронные визы (e-Visa). Заявки подаются онлайн через официальную систему e-Visa, которая работает на туркменском, русском и английском языках.
- Не нужно ехать в посольство
- Документы подаются онлайн
- Готовая виза приходит в электронном виде

![Кратер Дарваза ночью — «Врата ада» в пустыне Каракумы. Фото: Benjamin Goetzinger, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/darvaza.jpg)

## Как это работает с TGS Travel
Туристы путешествуют по Туркменистану вместе с аккредитованным туроператором и гидом, поэтому оформление визы мы полностью берём на себя:
- Вы присылаете нам документы — скан паспорта и фото
- Мы заполняем и подаём заявку в системе e-Visa
- Вы получаете от нас готовую визу на почту или в мессенджер
- Распечатываете её и показываете на границе

Вам не нужно разбираться в формах и правилах — мы ведём весь процесс и держим вас в курсе.

## Что важно знать
- Подавайте заявку заранее — мы подскажем актуальные сроки рассмотрения для ваших дат.
- Самостоятельные поездки без гида для туристов в Туркменистане не разрешены: на маршруте вас сопровождает наш гид.
- Правила и сборы могут меняться — перед подачей мы проверим актуальные требования для вашего гражданства.

![Монумент Независимости в Ашхабаде. Фото: Hans Birger Nilsen, CC BY 2.0](https://tgstraveluz.com/img/blog/turkmenistan-evisa.jpg)

## Туркменистан и Узбекистан в одной поездке
Электронная виза особенно удобна для комбинированных маршрутов: Хива и Бухара в Узбекистане — а затем через сухопутную границу в Туркменистан, к Куня-Ургенчу, Дарвазе и Ашхабаду. Мы встретим вас на границе и проведём по всему маршруту.

Хотите в Туркменистан? Напишите нам в WhatsApp или Telegram — начнём оформлять визу сразу.$t$),
'en', jsonb_build_object(
'title', $t$Turkmenistan launches an e-Visa: send us your documents, we send you the ready visa$t$,
'excerpt', $t$Since 1 October 2026 you can enter Turkmenistan on an electronic visa. No paper invitations, no trips to the embassy — TGS Travel handles everything for you.$t$,
'body', $t$Turkmenistan is one of the most closed and mysterious countries in Central Asia: white-marble Ashgabat, the burning Darvaza crater in the middle of the Karakum desert, the ruins of ancient Merv and Kunya-Urgench. Getting here has always been hard — a paper invitation, a long wait, a visa at the border. Now it is much easier.

## What has changed
Since 1 October 2026, the State Migration Service of Turkmenistan issues electronic visas (e-Visa). Applications are filed online through the official e-Visa system, available in Turkmen, Russian and English.
- No trips to the embassy
- Documents are submitted online
- The visa is issued electronically

![The Darvaza crater at night — the "Door to Hell" in the Karakum desert. Photo: Benjamin Goetzinger, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/darvaza.jpg)

## How it works with TGS Travel
Tourists travel in Turkmenistan with an accredited tour operator and guide, so we take care of the whole visa process:
- You send us your documents — a passport scan and a photo
- We fill in and submit the application in the e-Visa system
- We send you the ready visa by email or messenger
- You print it and show it at the border

No forms or rules to figure out — we run the whole process and keep you updated.

## Good to know
- Apply in advance — we will tell you the current processing times for your dates.
- Independent travel without a guide is not allowed for tourists in Turkmenistan: our guide accompanies you along the route.
- Rules and fees may change — before applying we check the current requirements for your nationality.

![The Independence Monument in Ashgabat. Photo: Hans Birger Nilsen, CC BY 2.0](https://tgstraveluz.com/img/blog/turkmenistan-evisa.jpg)

## Turkmenistan and Uzbekistan in one trip
The e-Visa is especially handy for combined routes: Khiva and Bukhara in Uzbekistan, then across the land border into Turkmenistan — to Kunya-Urgench, Darvaza and Ashgabat. We will meet you at the border and guide you along the whole route.

Ready for Turkmenistan? Message us on WhatsApp or Telegram and we will start your visa right away.$t$),
'fr', jsonb_build_object(
'title', $t$Le Turkménistan lance le visa électronique : envoyez-nous vos documents, nous vous envoyons le visa$t$,
'excerpt', $t$Depuis le 1er octobre 2026, on peut entrer au Turkménistan avec un visa électronique. Plus de lettre d'invitation papier ni de démarches à l'ambassade — TGS Travel s'occupe de tout.$t$,
'body', $t$Le Turkménistan est l'un des pays les plus fermés et mystérieux d'Asie centrale : Achgabat et son marbre blanc, le cratère enflammé de Darvaza au milieu du désert du Karakoum, les ruines de l'antique Merv et de Kounia-Ourguentch. Y entrer a toujours été compliqué : invitation papier, longue attente, visa à la frontière. C'est désormais bien plus simple.

## Ce qui a changé
Depuis le 1er octobre 2026, le Service national des migrations du Turkménistan délivre des visas électroniques (e-Visa). Les demandes se font en ligne via le système officiel e-Visa, disponible en turkmène, en russe et en anglais.
- Plus besoin de se rendre à l'ambassade
- Les documents sont envoyés en ligne
- Le visa est délivré au format électronique

![Le cratère de Darvaza la nuit — la « Porte de l'enfer » dans le désert du Karakoum. Photo : Benjamin Goetzinger, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/darvaza.jpg)

## Comment ça marche avec TGS Travel
Au Turkménistan, les touristes voyagent avec un voyagiste accrédité et un guide ; nous prenons donc en charge toute la démarche :
- Vous nous envoyez vos documents — scan du passeport et photo
- Nous remplissons et déposons la demande dans le système e-Visa
- Nous vous envoyons le visa par e-mail ou messagerie
- Vous l'imprimez et le présentez à la frontière

Aucun formulaire à comprendre — nous suivons tout le dossier et vous tenons informé.

## Bon à savoir
- Faites la demande à l'avance — nous vous indiquerons les délais actuels pour vos dates.
- Les voyages sans guide ne sont pas autorisés pour les touristes au Turkménistan : notre guide vous accompagne sur tout l'itinéraire.
- Les règles et les frais peuvent évoluer — avant le dépôt, nous vérifions les exigences en vigueur pour votre nationalité.

![Le monument de l'Indépendance à Achgabat. Photo : Hans Birger Nilsen, CC BY 2.0](https://tgstraveluz.com/img/blog/turkmenistan-evisa.jpg)

## Turkménistan et Ouzbékistan en un seul voyage
Le visa électronique est idéal pour les circuits combinés : Khiva et Boukhara en Ouzbékistan, puis la frontière terrestre vers le Turkménistan — Kounia-Ourguentch, Darvaza et Achgabat. Nous vous accueillons à la frontière et vous accompagnons tout au long du voyage.

Envie de Turkménistan ? Écrivez-nous sur WhatsApp ou Telegram — nous lançons votre visa tout de suite.$t$),
'de', jsonb_build_object(
'title', $t$Turkmenistan führt das E-Visum ein: Sie schicken uns Ihre Unterlagen, wir schicken Ihnen das fertige Visum$t$,
'excerpt', $t$Seit dem 1. Oktober 2026 können Sie mit einem elektronischen Visum nach Turkmenistan einreisen. Keine Einladung auf Papier, kein Gang zur Botschaft — TGS Travel erledigt alles für Sie.$t$,
'body', $t$Turkmenistan ist eines der verschlossensten und geheimnisvollsten Länder Zentralasiens: das weiße Marmor-Aschgabat, der brennende Krater von Darwasa mitten in der Karakum-Wüste, die Ruinen des alten Merw und von Köneürgenç. Die Einreise war immer kompliziert — Einladung auf Papier, lange Wartezeit, Visum an der Grenze. Jetzt ist es deutlich einfacher.

## Was sich geändert hat
Seit dem 1. Oktober 2026 stellt der Staatliche Migrationsdienst Turkmenistans elektronische Visa (E-Visa) aus. Anträge werden online über das offizielle E-Visa-System gestellt, das auf Turkmenisch, Russisch und Englisch verfügbar ist.
- Kein Besuch bei der Botschaft nötig
- Die Unterlagen werden online eingereicht
- Das Visum wird elektronisch ausgestellt

![Der Krater von Darwasa bei Nacht — das „Tor zur Hölle“ in der Karakum-Wüste. Foto: Benjamin Goetzinger, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/darvaza.jpg)

## So läuft es mit TGS Travel
Touristen reisen in Turkmenistan mit einem akkreditierten Reiseveranstalter und Guide — deshalb übernehmen wir den gesamten Visumantrag:
- Sie schicken uns Ihre Unterlagen — Passkopie und Foto
- Wir füllen den Antrag im E-Visa-System aus und reichen ihn ein
- Sie erhalten das fertige Visum per E-Mail oder Messenger
- Sie drucken es aus und zeigen es an der Grenze vor

Keine Formulare, keine Regeln zum Durchblicken — wir begleiten den gesamten Ablauf und halten Sie auf dem Laufenden.

## Gut zu wissen
- Beantragen Sie rechtzeitig — wir nennen Ihnen die aktuellen Bearbeitungszeiten für Ihre Reisedaten.
- Individualreisen ohne Guide sind für Touristen in Turkmenistan nicht erlaubt: Unser Guide begleitet Sie auf der gesamten Route.
- Regeln und Gebühren können sich ändern — vor dem Antrag prüfen wir die aktuellen Anforderungen für Ihre Staatsangehörigkeit.

![Das Unabhängigkeitsdenkmal in Aschgabat. Foto: Hans Birger Nilsen, CC BY 2.0](https://tgstraveluz.com/img/blog/turkmenistan-evisa.jpg)

## Turkmenistan und Usbekistan auf einer Reise
Das E-Visum ist ideal für kombinierte Routen: Chiwa und Buchara in Usbekistan, dann über die Landgrenze nach Turkmenistan — nach Köneürgenç, Darwasa und Aschgabat. Wir holen Sie an der Grenze ab und begleiten Sie auf der ganzen Route.

Lust auf Turkmenistan? Schreiben Sie uns per WhatsApp oder Telegram — wir starten Ihren Visumantrag sofort.$t$),
'tr', jsonb_build_object(
'title', $t$Türkmenistan elektronik vizeye geçti: belgelerinizi gönderin, hazır vizenizi biz gönderelim$t$,
'excerpt', $t$1 Ekim 2026'dan itibaren Türkmenistan'a elektronik vizeyle girilebiliyor. Kâğıt davetiye ve konsolosluk kuyruğu yok — TGS Travel her şeyi sizin için halleder.$t$,
'body', $t$Türkmenistan, Orta Asya'nın en kapalı ve en gizemli ülkelerinden biri: beyaz mermerden Aşkabat, Karakum Çölü'nün ortasında yanan Derweze krateri, antik Merv ve Köneürgenç kalıntıları. Buraya gitmek her zaman zordu — kâğıt davetiye, uzun bekleme, sınırda vize. Artık çok daha kolay.

## Ne değişti
1 Ekim 2026'dan itibaren Türkmenistan Devlet Göç Hizmeti elektronik vize (e-Visa) veriyor. Başvurular, Türkmence, Rusça ve İngilizce kullanılabilen resmi e-Visa sistemi üzerinden çevrimiçi yapılıyor.
- Konsolosluğa gitmeye gerek yok
- Belgeler çevrimiçi gönderiliyor
- Vize elektronik olarak düzenleniyor

![Gece Derweze krateri — Karakum Çölü'ndeki "Cehennemin Kapısı". Fotoğraf: Benjamin Goetzinger, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/darvaza.jpg)

## TGS Travel ile nasıl işliyor
Türkmenistan'da turistler akredite bir tur operatörü ve rehberle seyahat eder; bu yüzden vize sürecinin tamamını biz üstleniyoruz:
- Belgelerinizi bize gönderirsiniz — pasaport taraması ve fotoğraf
- Başvuruyu e-Visa sisteminde doldurup gönderiyoruz
- Hazır vizenizi e-posta veya mesajla size iletiyoruz
- Çıktısını alıp sınırda gösterirsiniz

Form ve kurallarla uğraşmanıza gerek yok — tüm süreci biz yürütür, sizi bilgilendiririz.

## Bilmeniz gerekenler
- Başvuruyu önceden yapın — tarihleriniz için güncel işlem sürelerini size bildiririz.
- Türkmenistan'da turistlerin rehbersiz seyahat etmesine izin verilmiyor: rota boyunca rehberimiz size eşlik eder.
- Kurallar ve ücretler değişebilir — başvurudan önce vatandaşlığınız için güncel şartları kontrol ederiz.

![Aşkabat'taki Bağımsızlık Anıtı. Fotoğraf: Hans Birger Nilsen, CC BY 2.0](https://tgstraveluz.com/img/blog/turkmenistan-evisa.jpg)

## Türkmenistan ve Özbekistan tek seyahatte
Elektronik vize özellikle kombine rotalar için çok kullanışlı: Özbekistan'da Hive ve Buhara, ardından kara sınırından Türkmenistan'a — Köneürgenç, Derweze ve Aşkabat. Sizi sınırda karşılar ve tüm rota boyunca eşlik ederiz.

Türkmenistan'a gitmek ister misiniz? Bize WhatsApp veya Telegram'dan yazın — vize işlemlerinize hemen başlayalım.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();


insert into public.posts (slug, status, cover_image, published_at, content)
values (
'2027-year-of-sustainable-tourism',
'published',
'https://tgstraveluz.com/img/blog/tourism-2027.jpg',
'2026-12-08 11:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$2027 — Международный год устойчивого и жизнестойкого туризма. Что это значит для путешественников$t$,
'excerpt', $t$По инициативе Узбекистана ООН объявила 2027 год Международным годом устойчивого и жизнестойкого туризма. 27 ноября 2026 года в Ташкенте прошла официальная церемония открытия.$t$,
'body', $t$В феврале 2024 года Генеральная Ассамблея ООН единогласно приняла резолюцию, объявившую 2027 год Международным годом устойчивого и жизнестойкого туризма. Инициатором документа выступил Узбекистан, а соавторами — более 80 стран.

## Открытие в Ташкенте
27 ноября 2026 года в Ташкенте прошла официальная церемония открытия Года. Она состоялась в рамках 31-й Ташкентской международной туристической ярмарки «Туризм на Шёлковом пути». В церемонии участвовали генеральный секретарь ООН Туризм Шайха Аль Новаис и представители более 45 стран. Приветствие президента Шавката Мирзиёева участникам зачитала руководитель Администрации президента Саида Мирзиёева.

![Площадь Регистан в Самарканде. Фото: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Что такое устойчивый и жизнестойкий туризм
Если просто — это путешествия, которые:
- бережно относятся к природе и культурному наследию;
- приносят доход местным жителям — семейным гостевым домам, ремесленникам, гидам и фермерам;
- развивают регионы и сёла, а не только крупные города;
- выдерживают кризисы — пандемии, экономические и геополитические потрясения.

Резолюция ООН отдельно подчёркивает роль туризма в сохранении культурного наследия разных цивилизаций, укреплении мира и взаимопонимания между народами, а также важность «зелёного» туризма и экотуризма.

## Цифры: туризм в Узбекистане растёт
По данным, которые прозвучали на церемонии:
- за первые 10 месяцев 2026 года Узбекистан посетили 11,6 млн туристов — столько же, сколько за весь 2025 год;
- экспорт туристических услуг вырос в 1,5 раза и достиг 6 млрд долларов;
- в туризме и смежных сферах работают около 1 млн человек.

К 2030 году страна ставит цель принимать 20 млн иностранных туристов в год.

![Минарет Кальта-Минор в Хиве. Фото: Bgag, CC0](https://tgstraveluz.com/img/blog/khiva.jpg)

## Что это значит для путешественников
- Больше внимания регионам: горы, пустыни, озёра и сёла становятся доступнее.
- Развиваются экотуризм и гостевые дома — можно пожить в узбекской семье, попробовать домашнюю кухню и ремёсла.
- Центральная Азия как единое туристическое пространство: Узбекистан делает ставку на сотрудничество с соседями, и маршруты по нескольким странам за одну поездку становятся проще.
- В 2027 году ожидается много событий и фестивалей — отличное время для поездки.

![Большой Чимган — горы недалеко от Ташкента. Фото: Jabez, общественное достояние](https://tgstraveluz.com/img/blog/chimgan.jpg)

## Путешествуйте с TGS Travel
Нам близки принципы устойчивого туризма: мы работаем с местными гидами, семейными гостевыми домами и мастерами и показываем не только Самарканд и Бухару, но и горы, пустыню и сёла. Хотите встретить 2027 год в Узбекистане или запланировать поездку на весну? Напишите нам — соберём маршрут под вас.

Источник: репортаж «Газеты.uz» об открытии Года в Ташкенте, 27 ноября 2026 года.$t$),
'en', jsonb_build_object(
'title', $t$2027 is the International Year of Sustainable and Resilient Tourism. What it means for travellers$t$,
'excerpt', $t$On Uzbekistan's initiative, the UN declared 2027 the International Year of Sustainable and Resilient Tourism. The official opening ceremony took place in Tashkent on 27 November 2026.$t$,
'body', $t$In February 2024 the UN General Assembly unanimously adopted a resolution declaring 2027 the International Year of Sustainable and Resilient Tourism. The resolution was initiated by Uzbekistan and co-sponsored by more than 80 countries.

## The opening in Tashkent
On 27 November 2026 the official opening ceremony of the Year took place in Tashkent, as part of the 31st Tashkent International Tourism Fair "Tourism on the Silk Road". It was attended by UN Tourism Secretary-General Shaikha Al Nowais and delegates from more than 45 countries. President Shavkat Mirziyoyev's address to the participants was read out by the head of the Presidential Administration, Saida Mirziyoyeva.

![Registan Square in Samarkand. Photo: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## What sustainable and resilient tourism means
Put simply, it is travel that:
- respects nature and cultural heritage;
- brings income to local people — family guesthouses, craftspeople, guides and farmers;
- develops regions and villages, not only big cities;
- withstands crises — pandemics, economic and geopolitical shocks.

The UN resolution highlights the role of tourism in preserving the heritage of different civilisations, strengthening peace and understanding between peoples, and the importance of green tourism and ecotourism.

## The numbers: tourism in Uzbekistan is growing
According to figures announced at the ceremony:
- in the first 10 months of 2026 Uzbekistan welcomed 11.6 million tourists — as many as in the whole of 2025;
- exports of tourism services grew 1.5 times to 6 billion US dollars;
- about 1 million people work in tourism and related sectors.

By 2030 the country aims to welcome 20 million foreign tourists a year.

![The Kalta Minor minaret in Khiva. Photo: Bgag, CC0](https://tgstraveluz.com/img/blog/khiva.jpg)

## What it means for travellers
- More attention to the regions: mountains, deserts, lakes and villages are becoming easier to reach.
- Ecotourism and guesthouses are growing — you can stay with an Uzbek family and try home cooking and local crafts.
- Central Asia as one tourism space: Uzbekistan is betting on cooperation with its neighbours, so multi-country trips are getting easier.
- 2027 promises plenty of events and festivals — a great time to visit.

![Greater Chimgan — mountains near Tashkent. Photo: Jabez, public domain](https://tgstraveluz.com/img/blog/chimgan.jpg)

## Travel with TGS Travel
Sustainable tourism is close to our hearts: we work with local guides, family guesthouses and craftspeople, and we show you not only Samarkand and Bukhara but also the mountains, the desert and the villages. Want to spend 2027 in Uzbekistan or plan a spring trip? Message us and we will build a route around you.

Source: Gazeta.uz report on the opening of the Year in Tashkent, 27 November 2026.$t$),
'fr', jsonb_build_object(
'title', $t$2027, Année internationale du tourisme durable et résilient : ce que cela change pour les voyageurs$t$,
'excerpt', $t$À l'initiative de l'Ouzbékistan, l'ONU a proclamé 2027 Année internationale du tourisme durable et résilient. La cérémonie officielle d'ouverture s'est tenue à Tachkent le 27 novembre 2026.$t$,
'body', $t$En février 2024, l'Assemblée générale des Nations unies a adopté à l'unanimité une résolution proclamant 2027 Année internationale du tourisme durable et résilient. Le texte a été présenté par l'Ouzbékistan et coparrainé par plus de 80 pays.

## L'ouverture à Tachkent
Le 27 novembre 2026, la cérémonie officielle d'ouverture de l'Année s'est déroulée à Tachkent, dans le cadre de la 31e Foire internationale du tourisme de Tachkent « Le tourisme sur la Route de la soie ». Y ont participé la secrétaire générale d'ONU Tourisme, Shaikha Al Nowais, et des délégations de plus de 45 pays. Le message du président Chavkat Mirziyoyev a été lu par la cheffe de l'Administration présidentielle, Saida Mirziyoyeva.

![La place du Registan à Samarcande. Photo : Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Le tourisme durable et résilient, c'est quoi ?
En bref, ce sont des voyages qui :
- respectent la nature et le patrimoine culturel ;
- font vivre les habitants — maisons d'hôtes familiales, artisans, guides et agriculteurs ;
- développent les régions et les villages, pas seulement les grandes villes ;
- résistent aux crises — pandémies, chocs économiques et géopolitiques.

La résolution de l'ONU souligne le rôle du tourisme dans la préservation du patrimoine des civilisations, le renforcement de la paix et de la compréhension entre les peuples, ainsi que l'importance du tourisme vert et de l'écotourisme.

## Les chiffres : le tourisme ouzbek en plein essor
Selon les chiffres annoncés lors de la cérémonie :
- au cours des 10 premiers mois de 2026, l'Ouzbékistan a accueilli 11,6 millions de touristes — autant que sur toute l'année 2025 ;
- les exportations de services touristiques ont été multipliées par 1,5 pour atteindre 6 milliards de dollars ;
- environ 1 million de personnes travaillent dans le tourisme et les secteurs liés.

D'ici 2030, le pays vise 20 millions de touristes étrangers par an.

![Le minaret Kalta Minor à Khiva. Photo : Bgag, CC0](https://tgstraveluz.com/img/blog/khiva.jpg)

## Ce que cela change pour les voyageurs
- Les régions sont mises en avant : montagnes, déserts, lacs et villages deviennent plus accessibles.
- L'écotourisme et les maisons d'hôtes se développent — on peut séjourner dans une famille ouzbèke, goûter la cuisine maison et découvrir l'artisanat.
- L'Asie centrale comme un seul espace touristique : l'Ouzbékistan mise sur la coopération avec ses voisins, ce qui simplifie les voyages dans plusieurs pays.
- 2027 s'annonce riche en événements et festivals — le bon moment pour partir.

![Le Grand Tchimgan — des montagnes près de Tachkent. Photo : Jabez, domaine public](https://tgstraveluz.com/img/blog/chimgan.jpg)

## Voyagez avec TGS Travel
Le tourisme durable nous tient à cœur : nous travaillons avec des guides locaux, des maisons d'hôtes familiales et des artisans, et nous vous montrons non seulement Samarcande et Boukhara, mais aussi les montagnes, le désert et les villages. Envie de vivre 2027 en Ouzbékistan ou de préparer un voyage au printemps ? Écrivez-nous — nous composerons un itinéraire sur mesure.

Source : reportage de Gazeta.uz sur l'ouverture de l'Année à Tachkent, 27 novembre 2026.$t$),
'de', jsonb_build_object(
'title', $t$2027 ist das Internationale Jahr des nachhaltigen und widerstandsfähigen Tourismus. Was das für Reisende bedeutet$t$,
'excerpt', $t$Auf Initiative Usbekistans haben die Vereinten Nationen 2027 zum Internationalen Jahr des nachhaltigen und widerstandsfähigen Tourismus erklärt. Die offizielle Eröffnung fand am 27. November 2026 in Taschkent statt.$t$,
'body', $t$Im Februar 2024 nahm die UN-Generalversammlung einstimmig eine Resolution an, die 2027 zum Internationalen Jahr des nachhaltigen und widerstandsfähigen Tourismus erklärt. Eingebracht wurde sie von Usbekistan, mehr als 80 Länder unterstützten sie als Miteinbringer.

## Die Eröffnung in Taschkent
Am 27. November 2026 fand in Taschkent die offizielle Eröffnungszeremonie des Jahres statt — im Rahmen der 31. Internationalen Tourismusmesse Taschkent „Tourismus an der Seidenstraße“. Teilgenommen haben die Generalsekretärin von UN Tourism, Shaikha Al Nowais, sowie Vertreter aus mehr als 45 Ländern. Die Grußbotschaft von Präsident Schawkat Mirsijojew verlas die Leiterin der Präsidialverwaltung, Saida Mirsijojewa.

![Der Registan in Samarkand. Foto: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Was bedeutet nachhaltiger und widerstandsfähiger Tourismus?
Einfach gesagt: Reisen, die
- Natur und Kulturerbe respektieren;
- den Menschen vor Ort Einkommen bringen — Familienpensionen, Handwerkern, Guides und Bauern;
- Regionen und Dörfer fördern, nicht nur Großstädte;
- Krisen standhalten — Pandemien, wirtschaftlichen und geopolitischen Schocks.

Die UN-Resolution betont die Rolle des Tourismus beim Erhalt des Erbes verschiedener Zivilisationen, bei der Stärkung von Frieden und Verständigung zwischen den Völkern sowie die Bedeutung von grünem Tourismus und Ökotourismus.

## Die Zahlen: Usbekistans Tourismus wächst
Laut den bei der Zeremonie genannten Zahlen:
- In den ersten 10 Monaten 2026 kamen 11,6 Millionen Touristen nach Usbekistan — so viele wie im gesamten Jahr 2025;
- der Export touristischer Dienstleistungen wuchs um das 1,5-Fache auf 6 Milliarden US-Dollar;
- rund 1 Million Menschen arbeiten im Tourismus und in verwandten Bereichen.

Bis 2030 will das Land jährlich 20 Millionen ausländische Touristen empfangen.

![Das Minarett Kalta Minor in Chiwa. Foto: Bgag, CC0](https://tgstraveluz.com/img/blog/khiva.jpg)

## Was das für Reisende bedeutet
- Mehr Aufmerksamkeit für die Regionen: Berge, Wüsten, Seen und Dörfer werden leichter erreichbar.
- Ökotourismus und Gästehäuser wachsen — Sie können bei einer usbekischen Familie wohnen, Hausmannskost probieren und Handwerk kennenlernen.
- Zentralasien als ein Reiseraum: Usbekistan setzt auf Zusammenarbeit mit den Nachbarn, Reisen durch mehrere Länder werden einfacher.
- 2027 verspricht viele Veranstaltungen und Festivals — eine ideale Reisezeit.

![Der Große Tschimgan — Berge nahe Taschkent. Foto: Jabez, gemeinfrei](https://tgstraveluz.com/img/blog/chimgan.jpg)

## Reisen Sie mit TGS Travel
Nachhaltiger Tourismus liegt uns am Herzen: Wir arbeiten mit lokalen Guides, Familienpensionen und Handwerkern und zeigen Ihnen nicht nur Samarkand und Buchara, sondern auch Berge, Wüste und Dörfer. Sie möchten 2027 in Usbekistan erleben oder eine Frühlingsreise planen? Schreiben Sie uns — wir stellen Ihre Route individuell zusammen.

Quelle: Bericht von Gazeta.uz über die Eröffnung des Jahres in Taschkent, 27. November 2026.$t$),
'tr', jsonb_build_object(
'title', $t$2027 Uluslararası Sürdürülebilir ve Dayanıklı Turizm Yılı ilan edildi. Gezginler için ne anlama geliyor?$t$,
'excerpt', $t$Özbekistan'ın girişimiyle BM, 2027'yi Uluslararası Sürdürülebilir ve Dayanıklı Turizm Yılı ilan etti. Resmi açılış töreni 27 Kasım 2026'da Taşkent'te yapıldı.$t$,
'body', $t$Şubat 2024'te BM Genel Kurulu, 2027'yi Uluslararası Sürdürülebilir ve Dayanıklı Turizm Yılı ilan eden kararı oy birliğiyle kabul etti. Kararı Özbekistan sundu; 80'den fazla ülke de ortak sunucu oldu.

## Taşkent'teki açılış
27 Kasım 2026'da Yılın resmi açılış töreni Taşkent'te, 31. Taşkent Uluslararası Turizm Fuarı "İpek Yolu'nda Turizm" kapsamında düzenlendi. Törene BM Turizm Genel Sekreteri Shaikha Al Nowais ve 45'ten fazla ülkeden temsilciler katıldı. Cumhurbaşkanı Şevket Mirziyoyev'in katılımcılara mesajını Cumhurbaşkanlığı İdaresi Başkanı Saida Mirziyoyeva okudu.

![Semerkant'taki Registan Meydanı. Fotoğraf: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Sürdürülebilir ve dayanıklı turizm nedir?
Kısaca, şu özelliklere sahip seyahatler:
- doğaya ve kültürel mirasa saygı gösterir;
- yerel halka gelir getirir — aile pansiyonlarına, zanaatkârlara, rehberlere ve çiftçilere;
- yalnızca büyük şehirleri değil, bölgeleri ve köyleri de kalkındırır;
- krizlere — salgınlara, ekonomik ve jeopolitik şoklara — dayanıklıdır.

BM kararı, turizmin farklı medeniyetlerin mirasını korumadaki, halklar arasında barışı ve anlayışı güçlendirmedeki rolünü ve yeşil turizm ile ekoturizmin önemini vurguluyor.

## Rakamlarla Özbekistan turizmi büyüyor
Törende açıklanan verilere göre:
- 2026'nın ilk 10 ayında Özbekistan'ı 11,6 milyon turist ziyaret etti — 2025'in tamamı kadar;
- turizm hizmetleri ihracatı 1,5 kat artarak 6 milyar dolara ulaştı;
- turizm ve bağlantılı sektörlerde yaklaşık 1 milyon kişi çalışıyor.

Ülke, 2030'a kadar yılda 20 milyon yabancı turist ağırlamayı hedefliyor.

![Hive'deki Kalta Minor minaresi. Fotoğraf: Bgag, CC0](https://tgstraveluz.com/img/blog/khiva.jpg)

## Gezginler için ne anlama geliyor
- Bölgelere daha fazla ilgi: dağlar, çöller, göller ve köyler daha erişilebilir hale geliyor.
- Ekoturizm ve pansiyonlar gelişiyor — bir Özbek ailesinin yanında kalabilir, ev yemeklerini ve el sanatlarını tanıyabilirsiniz.
- Tek bir turizm alanı olarak Orta Asya: Özbekistan komşularıyla iş birliğine önem veriyor, böylece birkaç ülkeyi kapsayan seyahatler kolaylaşıyor.
- 2027 pek çok etkinlik ve festival vaat ediyor — seyahat için harika bir zaman.

![Büyük Çimgan — Taşkent yakınlarındaki dağlar. Fotoğraf: Jabez, kamu malı](https://tgstraveluz.com/img/blog/chimgan.jpg)

## TGS Travel ile seyahat edin
Sürdürülebilir turizm bizim için önemli: yerel rehberler, aile pansiyonları ve zanaatkârlarla çalışıyor, size yalnızca Semerkant ve Buhara'yı değil, dağları, çölü ve köyleri de gösteriyoruz. 2027'yi Özbekistan'da karşılamak ya da bahar için bir gezi planlamak ister misiniz? Bize yazın — rotanızı size özel hazırlayalım.

Kaynak: Gazeta.uz'un 27 Kasım 2026'da Taşkent'teki açılışa ilişkin haberi.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();

-- Проверка
select slug, status, published_at from public.posts order by published_at desc limit 5;
