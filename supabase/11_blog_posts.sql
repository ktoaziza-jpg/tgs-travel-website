-- Ещё четыре статьи в блог (5 языков): скоростной поезд Ташкент — Хива, единая туристическая виза
-- Центральной Азии, въезд в Узбекистан в 2026 году и Навруз 2027.
-- Запустить один раз в Supabase → SQL Editor. Можно повторно — статьи обновятся, а не задвоятся.
-- Фото лежат на сайте в папке img/blog — они появятся после Commit + Push в GitHub Desktop.

-- 1) Скоростной поезд «Жалолиддин Мангуберди»: Ташкент — Хива за 7,5 часа
insert into public.posts (slug, status, cover_image, published_at, content)
values (
'manguberdi-train-tashkent-khiva',
'published',
'https://tgstraveluz.com/img/blog/khiva.jpg',
'2026-12-08 14:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$Из Ташкента в Хиву за 7,5 часа: новый скоростной поезд «Жалолиддин Мангуберди»$t$,
'excerpt', $t$С мая 2026 года между Ташкентом и Хивой ходит скоростной поезд со скоростью до 250 км/ч. Самарканд, Бухара и Хива теперь легко соединяются в один маршрут по железной дороге.$t$,
'body', $t$Ещё недавно дорога из Ташкента в Хиву занимала почти целый день или требовала перелёта в Ургенч. 5 мая 2026 года на маршрут вышел новый скоростной поезд «Жалолиддин Мангуберди» — и вся классика Великого шёлкового пути теперь лежит на одной линии.

## Главное о поезде
- Скорость — до 250 км/ч, путь 1022 км занимает около 7,5 часа
- 7 вагонов и 389 мест
- Остановки: Самарканд, Бухара, Ургенч
- Поезд рассчитан на работу от −40 до +50 °C — важно для пустынного участка
- Это первый из шести поездов Hyundai Rotem, которые получит Узбекистан

Чтобы запустить скоростное движение, электрифицировали около 450 км линии Бухара — Ургенч — Хива.

![Скоростной поезд «Афросиаб» на вокзале Ташкента — он ходит по направлению Самарканд — Бухара. Фото: Nikolai Bulykin, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/afrosiyob.jpg)

## Расписание
- Из Ташкента: вторник, четверг, суббота — отправление в 7:00, прибытие в Хиву в 14:31
- Из Хивы: среда, пятница, воскресенье — отправление в 7:20, прибытие в Ташкент в 14:51

Расписание и дни курсирования могут меняться, а билеты в сезон раскупаются быстро — мы проверим актуальные данные и забронируем места под ваши даты.

## Что это меняет для путешественника
Классический маршрут Ташкент — Самарканд — Бухара — Хива теперь можно проехать целиком на поезде, без внутреннего перелёта и долгих переездов по трассе. Утром вы выезжаете из столицы, а уже к обеду гуляете по Ичан-Кале — внутреннему городу Хивы под охраной ЮНЕСКО. Удобно и в обратную сторону: начать путешествие с Хивы и закончить в Ташкенте.

![Ансамбль Пои-Калян в Бухаре — одна из остановок на маршруте. Фото: Fulvio Spada, CC BY-SA 2.0](https://tgstraveluz.com/img/blog/bukhara-poi-kalon.jpg)

## Поедем вместе
TGS Travel соберёт маршрут вокруг расписания поезда: билеты, встреча на вокзале, гостиницы в старых городах и гиды в Самарканде, Бухаре и Хиве. Напишите нам — подберём даты и места.

Источник: сообщение Kun.uz о запуске поезда, 5 мая 2026 года.$t$),
'en', jsonb_build_object(
'title', $t$Tashkent to Khiva in 7.5 hours: the new Jaloliddin Manguberdi high-speed train$t$,
'excerpt', $t$Since May 2026 a high-speed train running at up to 250 km/h links Tashkent and Khiva. Samarkand, Bukhara and Khiva now fit into one easy rail itinerary.$t$,
'body', $t$Until recently, getting from Tashkent to Khiva took almost a whole day or a flight to Urgench. On 5 May 2026 the new Jaloliddin Manguberdi high-speed train entered service — and the great Silk Road cities now sit on a single line.

## The train at a glance
- Up to 250 km/h; the 1,022 km journey takes about 7.5 hours
- 7 cars and 389 seats
- Stops: Samarkand, Bukhara, Urgench
- Built to run from −40 to +50 °C — important on the desert section
- The first of six Hyundai Rotem trains ordered by Uzbekistan

To make high-speed service possible, about 450 km of the Bukhara — Urgench — Khiva line was electrified.

![The Afrosiyob high-speed train at Tashkent station — it serves the Samarkand and Bukhara route. Photo: Nikolai Bulykin, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/afrosiyob.jpg)

## Timetable
- From Tashkent: Tuesday, Thursday, Saturday — departs 7:00, arrives in Khiva 14:31
- From Khiva: Wednesday, Friday, Sunday — departs 7:20, arrives in Tashkent 14:51

Timetables and operating days may change, and tickets sell out fast in high season — we will check the current schedule and book seats for your dates.

## What it means for travellers
The classic Tashkent — Samarkand — Bukhara — Khiva route can now be done entirely by train, with no domestic flight and no long road transfers. Leave the capital in the morning and by lunchtime you are walking through Itchan Kala, Khiva's UNESCO-listed inner town. It works just as well in reverse: start in Khiva and finish in Tashkent.

![The Poi Kalon ensemble in Bukhara — one of the stops on the route. Photo: Fulvio Spada, CC BY-SA 2.0](https://tgstraveluz.com/img/blog/bukhara-poi-kalon.jpg)

## Travel with us
TGS Travel will build your itinerary around the train: tickets, station transfers, hotels in the old towns and guides in Samarkand, Bukhara and Khiva. Get in touch — we will find the right dates and seats.

Source: Kun.uz report on the train's launch, 5 May 2026.$t$),
'fr', jsonb_build_object(
'title', $t$De Tachkent à Khiva en 7 h 30 : le nouveau train à grande vitesse Jaloliddin Manguberdi$t$,
'excerpt', $t$Depuis mai 2026, un train à grande vitesse roulant jusqu'à 250 km/h relie Tachkent à Khiva. Samarcande, Boukhara et Khiva se combinent désormais facilement en un seul circuit ferroviaire.$t$,
'body', $t$Il y a peu, rejoindre Khiva depuis Tachkent prenait presque une journée entière ou exigeait un vol vers Ourguentch. Le 5 mai 2026, le nouveau train à grande vitesse Jaloliddin Manguberdi a été mis en service — et les grandes villes de la Route de la soie se trouvent désormais sur une seule ligne.

## Le train en bref
- Jusqu'à 250 km/h ; les 1 022 km se parcourent en 7 h 30 environ
- 7 voitures et 389 places
- Arrêts : Samarcande, Boukhara, Ourguentch
- Conçu pour fonctionner de −40 à +50 °C — essentiel sur la section désertique
- Le premier des six trains Hyundai Rotem commandés par l'Ouzbékistan

Pour permettre la grande vitesse, environ 450 km de la ligne Boukhara — Ourguentch — Khiva ont été électrifiés.

![Le train à grande vitesse Afrosiyob en gare de Tachkent — il dessert Samarcande et Boukhara. Photo : Nikolai Bulykin, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/afrosiyob.jpg)

## Horaires
- Depuis Tachkent : mardi, jeudi, samedi — départ à 7 h 00, arrivée à Khiva à 14 h 31
- Depuis Khiva : mercredi, vendredi, dimanche — départ à 7 h 20, arrivée à Tachkent à 14 h 51

Les horaires et les jours de circulation peuvent changer, et les billets partent vite en haute saison — nous vérifions les horaires en vigueur et réservons vos places.

## Ce que cela change pour le voyageur
Le circuit classique Tachkent — Samarcande — Boukhara — Khiva peut désormais se faire entièrement en train, sans vol intérieur ni longs trajets en voiture. Départ de la capitale le matin, et à l'heure du déjeuner vous flânez dans l'Itchan Kala, la ville intérieure de Khiva inscrite à l'UNESCO. Le sens inverse fonctionne tout aussi bien.

![L'ensemble Poï Kalon à Boukhara — l'un des arrêts du trajet. Photo : Fulvio Spada, CC BY-SA 2.0](https://tgstraveluz.com/img/blog/bukhara-poi-kalon.jpg)

## Voyagez avec nous
TGS Travel construit votre itinéraire autour du train : billets, transferts depuis la gare, hôtels dans les vieilles villes et guides à Samarcande, Boukhara et Khiva. Écrivez-nous — nous trouverons les bonnes dates et les places.

Source : article de Kun.uz sur le lancement du train, 5 mai 2026.$t$),
'de', jsonb_build_object(
'title', $t$Von Taschkent nach Chiwa in 7,5 Stunden: der neue Hochgeschwindigkeitszug Jaloliddin Manguberdi$t$,
'excerpt', $t$Seit Mai 2026 verbindet ein Hochgeschwindigkeitszug mit bis zu 250 km/h Taschkent und Chiwa. Samarkand, Buchara und Chiwa lassen sich jetzt bequem zu einer Bahnreise verbinden.$t$,
'body', $t$Bis vor Kurzem dauerte die Fahrt von Taschkent nach Chiwa fast einen ganzen Tag oder erforderte einen Flug nach Urgench. Am 5. Mai 2026 nahm der neue Hochgeschwindigkeitszug Jaloliddin Manguberdi den Betrieb auf — und die großen Städte der Seidenstraße liegen nun an einer einzigen Strecke.

## Der Zug auf einen Blick
- Bis zu 250 km/h; die 1.022 km lange Strecke dauert etwa 7,5 Stunden
- 7 Wagen und 389 Sitzplätze
- Halte: Samarkand, Buchara, Urgench
- Ausgelegt für −40 bis +50 °C — wichtig auf dem Wüstenabschnitt
- Der erste von sechs Hyundai-Rotem-Zügen, die Usbekistan bestellt hat

Für den Hochgeschwindigkeitsverkehr wurden rund 450 km der Strecke Buchara — Urgench — Chiwa elektrifiziert.

![Der Hochgeschwindigkeitszug Afrosiyob am Bahnhof Taschkent — er fährt nach Samarkand und Buchara. Foto: Nikolai Bulykin, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/afrosiyob.jpg)

## Fahrplan
- Ab Taschkent: Dienstag, Donnerstag, Samstag — Abfahrt 7:00, Ankunft in Chiwa 14:31
- Ab Chiwa: Mittwoch, Freitag, Sonntag — Abfahrt 7:20, Ankunft in Taschkent 14:51

Fahrpläne und Verkehrstage können sich ändern, und in der Hochsaison sind die Tickets schnell ausverkauft — wir prüfen den aktuellen Fahrplan und buchen Plätze für Ihre Reisedaten.

## Was das für Reisende bedeutet
Die klassische Route Taschkent — Samarkand — Buchara — Chiwa lässt sich jetzt komplett mit der Bahn zurücklegen, ohne Inlandsflug und lange Autofahrten. Morgens verlassen Sie die Hauptstadt, mittags spazieren Sie schon durch Itchan Kala, die zum UNESCO-Welterbe gehörende Altstadt von Chiwa. Auch umgekehrt funktioniert es bestens.

![Das Ensemble Poi Kalon in Buchara — einer der Halte der Strecke. Foto: Fulvio Spada, CC BY-SA 2.0](https://tgstraveluz.com/img/blog/bukhara-poi-kalon.jpg)

## Reisen Sie mit uns
TGS Travel plant Ihre Route rund um den Zug: Tickets, Bahnhofstransfers, Hotels in den Altstädten und Reiseleiter in Samarkand, Buchara und Chiwa. Schreiben Sie uns — wir finden die passenden Termine und Plätze.

Quelle: Bericht von Kun.uz zum Start des Zuges, 5. Mai 2026.$t$),
'tr', jsonb_build_object(
'title', $t$Taşkent'ten Hive'ye 7,5 saatte: yeni hızlı tren Celaleddin Harzemşah (Manguberdi)$t$,
'excerpt', $t$Mayıs 2026'dan beri saatte 250 km'ye kadar hız yapan bir tren Taşkent ile Hive'yi birbirine bağlıyor. Semerkant, Buhara ve Hive artık tek bir tren rotasında kolayca birleşiyor.$t$,
'body', $t$Kısa süre öncesine kadar Taşkent'ten Hive'ye gitmek neredeyse bütün bir gün sürüyor ya da Ürgenç'e uçmayı gerektiriyordu. 5 Mayıs 2026'da yeni hızlı tren Jaloliddin Manguberdi hizmete girdi — ve İpek Yolu'nun büyük şehirleri artık tek bir hat üzerinde.

## Kısaca tren
- Saatte 250 km'ye kadar hız; 1.022 km'lik yolculuk yaklaşık 7,5 saat sürüyor
- 7 vagon ve 389 koltuk
- Duraklar: Semerkant, Buhara, Ürgenç
- −40 ile +50 °C arasında çalışacak şekilde tasarlandı — çöl kesimi için önemli
- Özbekistan'ın sipariş ettiği altı Hyundai Rotem treninin ilki

Hızlı tren seferleri için Buhara — Ürgenç — Hive hattının yaklaşık 450 km'si elektrikli hale getirildi.

![Taşkent garında Afrosiyob hızlı treni — Semerkant ve Buhara hattında çalışıyor. Fotoğraf: Nikolai Bulykin, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/afrosiyob.jpg)

## Sefer saatleri
- Taşkent'ten: salı, perşembe, cumartesi — kalkış 7:00, Hive'ye varış 14:31
- Hive'den: çarşamba, cuma, pazar — kalkış 7:20, Taşkent'e varış 14:51

Sefer saatleri ve günleri değişebilir, yüksek sezonda biletler hızla tükenir — güncel tarifeyi kontrol edip tarihleriniz için yer ayırtırız.

## Gezgin için ne değişiyor
Klasik Taşkent — Semerkant — Buhara — Hive rotası artık iç hat uçuşu ve uzun kara yolculukları olmadan tamamen trenle yapılabiliyor. Sabah başkentten çıkıyor, öğle vakti Hive'nin UNESCO listesindeki iç şehri İçan Kale'de dolaşıyorsunuz. Ters yönde de aynı kolaylıkla gidebilirsiniz.

![Buhara'daki Poi Kalon külliyesi — rotadaki duraklardan biri. Fotoğraf: Fulvio Spada, CC BY-SA 2.0](https://tgstraveluz.com/img/blog/bukhara-poi-kalon.jpg)

## Bizimle yolculuk edin
TGS Travel rotanızı trenin etrafında kurar: biletler, gar transferleri, eski şehirlerde oteller ve Semerkant, Buhara ve Hive'de rehberler. Bize yazın — doğru tarihleri ve koltukları birlikte bulalım.

Kaynak: Kun.uz'un trenin seferlere başlamasına ilişkin haberi, 5 Mayıs 2026.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();

-- 2) Единая туристическая виза Центральной Азии: что известно
insert into public.posts (slug, status, cover_image, published_at, content)
values (
'central-asia-single-visa',
'published',
'https://tgstraveluz.com/img/blog/song-kul.jpg',
'2026-12-08 13:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$«Азиатский шенген»: что известно о единой туристической визе Центральной Азии$t$,
'excerpt', $t$Страны региона снова обсуждают общую туристическую визу — Silk Visa. Рассказываем, на какой стадии идея, что мешает её запуску и как уже сейчас объехать несколько стран за одну поездку.$t$,
'body', $t$Одна виза — и можно путешествовать по Узбекистану, Казахстану, Кыргызстану и соседним странам. Идея «азиатского шенгена», или Silk Visa, обсуждается в регионе давно, и в 2026 году к ней вернулись снова.

## Откуда взялась идея
Впервые единую туристическую визу для Центральной Азии предложил Казахстан в 2018 году. Затем тема несколько раз уходила на второй план. 31 июля 2026 года президент Кыргызстана Садыр Жапаров вновь предложил её запустить, а Узбекистан и Казахстан поддержали инициативу. В августе на форуме в Оше обсуждали «зелёные коридоры» для туристов на границах.

## Что мешает
Единой визы пока нет. Главные вопросы — согласование между силовыми ведомствами и обмен данными о путешественниках между странами. Поэтому сроки запуска пока не названы.

![Озеро Сон-Куль в Кыргызстане — юрты на высоте около 3000 метров. Фото: Ninara, CC BY 2.0](https://tgstraveluz.com/img/blog/song-kul.jpg)

## Почему регион к этому идёт
Туризм в Центральной Азии быстро растёт. По данным WTTC, вклад туризма в экономику региона вырос с 6,7 млрд долларов в 2020 году до 20,1 млрд долларов в 2025-м. Всё больше путешественников хотят увидеть за одну поездку и Самарканд, и горные озёра Кыргызстана, и Памир.

## Что важно уже сейчас
- Для многих гражданств въезд в Узбекистан, Казахстан и Кыргызстан и так безвизовый или по электронной визе.
- В Таджикистане для Горно-Бадахшанской области (Памир) нужен отдельный пропуск GBAO, а для некоторых мест, например озёр Зоркуль и Сарез, — дополнительные разрешения, которые оформляются внутри страны.
- Правила разные для разных стран и гражданств — мы проверим их под ваш маршрут.

![Памирский тракт в Таджикистане. Фото: Benoît Vicart, CC0](https://tgstraveluz.com/img/blog/pamir.jpg)

## Несколько стран — одна поездка с TGS Travel
Не обязательно ждать единую визу. Мы уже сейчас собираем маршруты по нескольким странам Центральной Азии: переезды через границы, визы и пропуска, гиды и гостиницы на всём пути. Как только появятся новости о Silk Visa, расскажем о них в блоге.

Источники: Asia-Plus (16 сентября 2026), Kabar, The Times of Central Asia, WTTC.$t$),
'en', jsonb_build_object(
'title', $t$The "Asian Schengen": what we know about a single Central Asian tourist visa$t$,
'excerpt', $t$Countries in the region are again discussing a shared tourist visa — the Silk Visa. Here is where the idea stands, what is holding it back, and how to visit several countries in one trip today.$t$,
'body', $t$One visa to travel across Uzbekistan, Kazakhstan, Kyrgyzstan and their neighbours. The idea of an "Asian Schengen", or Silk Visa, has been discussed in the region for years — and in 2026 it is back on the agenda.

## Where the idea comes from
Kazakhstan first proposed a single tourist visa for Central Asia in 2018. The topic then faded several times. On 31 July 2026, Kyrgyz President Sadyr Japarov proposed launching it again, and Uzbekistan and Kazakhstan backed the initiative. In August, a forum in Osh discussed "green corridors" for tourists at the borders.

## What is holding it back
There is no single visa yet. The main issues are coordination between security agencies and the exchange of traveller data between countries, so no launch date has been announced.

![Song-Kul lake in Kyrgyzstan — yurts at about 3,000 metres. Photo: Ninara, CC BY 2.0](https://tgstraveluz.com/img/blog/song-kul.jpg)

## Why the region is moving this way
Tourism in Central Asia is growing fast. According to WTTC, tourism's contribution to the region's economy rose from $6.7 billion in 2020 to $20.1 billion in 2025. More and more travellers want to see Samarkand, Kyrgyzstan's mountain lakes and the Pamirs in a single trip.

## What matters right now
- For many nationalities, entry to Uzbekistan, Kazakhstan and Kyrgyzstan is already visa-free or via e-Visa.
- In Tajikistan, the Gorno-Badakhshan region (the Pamirs) requires a separate GBAO permit, and some places such as Zorkul and Sarez lakes need additional permits issued inside the country.
- Rules differ by country and nationality — we will check them for your itinerary.

![The Pamir Highway in Tajikistan. Photo: Benoît Vicart, CC0](https://tgstraveluz.com/img/blog/pamir.jpg)

## Several countries, one trip with TGS Travel
You don't have to wait for a single visa. We already put together multi-country routes across Central Asia: border crossings, visas and permits, guides and hotels all the way. As soon as there is news on the Silk Visa, we will share it on the blog.

Sources: Asia-Plus (16 September 2026), Kabar, The Times of Central Asia, WTTC.$t$),
'fr', jsonb_build_object(
'title', $t$Le « Schengen asiatique » : ce que l'on sait du visa touristique unique d'Asie centrale$t$,
'excerpt', $t$Les pays de la région discutent à nouveau d'un visa touristique commun — le Silk Visa. Où en est le projet, ce qui le freine, et comment visiter plusieurs pays en un seul voyage dès aujourd'hui.$t$,
'body', $t$Un seul visa pour voyager en Ouzbékistan, au Kazakhstan, au Kirghizistan et chez leurs voisins. L'idée d'un « Schengen asiatique », ou Silk Visa, circule dans la région depuis des années — et en 2026, elle revient sur la table.

## D'où vient l'idée
Le Kazakhstan a proposé pour la première fois un visa touristique unique pour l'Asie centrale en 2018. Le sujet est ensuite passé plusieurs fois au second plan. Le 31 juillet 2026, le président kirghize Sadyr Japarov a proposé de le relancer, et l'Ouzbékistan et le Kazakhstan ont soutenu l'initiative. En août, un forum à Och a discuté de « couloirs verts » pour les touristes aux frontières.

## Ce qui freine
Le visa unique n'existe pas encore. Les principales questions sont la coordination entre les services de sécurité et l'échange de données sur les voyageurs entre pays ; aucune date de lancement n'a donc été annoncée.

![Le lac Song-Koul au Kirghizistan — des yourtes à environ 3 000 mètres. Photo : Ninara, CC BY 2.0](https://tgstraveluz.com/img/blog/song-kul.jpg)

## Pourquoi la région avance dans ce sens
Le tourisme en Asie centrale progresse vite. Selon le WTTC, sa contribution à l'économie régionale est passée de 6,7 milliards de dollars en 2020 à 20,1 milliards en 2025. De plus en plus de voyageurs veulent découvrir Samarcande, les lacs de montagne du Kirghizistan et le Pamir en un seul voyage.

## Ce qui compte dès maintenant
- Pour de nombreuses nationalités, l'entrée en Ouzbékistan, au Kazakhstan et au Kirghizistan se fait déjà sans visa ou avec un e-Visa.
- Au Tadjikistan, la région du Haut-Badakhchan (le Pamir) exige un permis GBAO distinct, et certains sites comme les lacs Zorkoul et Sarez demandent des autorisations supplémentaires délivrées sur place.
- Les règles varient selon le pays et la nationalité — nous les vérifions pour votre itinéraire.

![La route du Pamir au Tadjikistan. Photo : Benoît Vicart, CC0](https://tgstraveluz.com/img/blog/pamir.jpg)

## Plusieurs pays, un seul voyage avec TGS Travel
Inutile d'attendre le visa unique. Nous organisons déjà des circuits multi-pays en Asie centrale : passages de frontières, visas et permis, guides et hôtels tout au long du trajet. Dès qu'il y aura du nouveau sur le Silk Visa, nous en parlerons sur le blog.

Sources : Asia-Plus (16 septembre 2026), Kabar, The Times of Central Asia, WTTC.$t$),
'de', jsonb_build_object(
'title', $t$Das „asiatische Schengen“: Was über ein gemeinsames Touristenvisum für Zentralasien bekannt ist$t$,
'excerpt', $t$Die Länder der Region diskutieren erneut über ein gemeinsames Touristenvisum — das Silk Visa. Wo die Idee steht, was sie bremst und wie man schon heute mehrere Länder auf einer Reise besucht.$t$,
'body', $t$Ein Visum für Usbekistan, Kasachstan, Kirgisistan und die Nachbarländer. Die Idee eines „asiatischen Schengen“, auch Silk Visa genannt, wird in der Region seit Jahren diskutiert — und 2026 steht sie wieder auf der Tagesordnung.

## Woher die Idee kommt
Kasachstan schlug 2018 erstmals ein gemeinsames Touristenvisum für Zentralasien vor. Danach geriet das Thema mehrfach in den Hintergrund. Am 31. Juli 2026 brachte der kirgisische Präsident Sadyr Japarow die Idee erneut ein, Usbekistan und Kasachstan unterstützten sie. Im August wurde auf einem Forum in Osch über „grüne Korridore“ für Touristen an den Grenzen gesprochen.

## Was bremst
Ein gemeinsames Visum gibt es noch nicht. Die wichtigsten Fragen sind die Abstimmung zwischen den Sicherheitsbehörden und der Austausch von Reisendendaten zwischen den Ländern. Ein Starttermin wurde daher noch nicht genannt.

![Der Song-Köl-See in Kirgisistan — Jurten auf rund 3.000 Metern. Foto: Ninara, CC BY 2.0](https://tgstraveluz.com/img/blog/song-kul.jpg)

## Warum die Region diesen Weg geht
Der Tourismus in Zentralasien wächst schnell. Laut WTTC stieg sein Beitrag zur Wirtschaft der Region von 6,7 Milliarden Dollar im Jahr 2020 auf 20,1 Milliarden Dollar im Jahr 2025. Immer mehr Reisende möchten Samarkand, die Bergseen Kirgisistans und den Pamir auf einer Reise erleben.

## Was schon jetzt wichtig ist
- Für viele Staatsangehörigkeiten ist die Einreise nach Usbekistan, Kasachstan und Kirgisistan bereits visumfrei oder per E-Visum möglich.
- In Tadschikistan braucht man für die Region Berg-Badachschan (Pamir) eine eigene GBAO-Genehmigung, für manche Orte wie die Seen Zorkul und Sarez zusätzliche Genehmigungen, die im Land ausgestellt werden.
- Die Regeln unterscheiden sich je nach Land und Staatsangehörigkeit — wir prüfen sie für Ihre Route.

![Der Pamir Highway in Tadschikistan. Foto: Benoît Vicart, CC0](https://tgstraveluz.com/img/blog/pamir.jpg)

## Mehrere Länder, eine Reise mit TGS Travel
Sie müssen nicht auf das gemeinsame Visum warten. Wir stellen schon heute Rundreisen durch mehrere Länder Zentralasiens zusammen: Grenzübergänge, Visa und Genehmigungen, Reiseleiter und Hotels auf der ganzen Strecke. Sobald es Neuigkeiten zum Silk Visa gibt, berichten wir im Blog.

Quellen: Asia-Plus (16. September 2026), Kabar, The Times of Central Asia, WTTC.$t$),
'tr', jsonb_build_object(
'title', $t$"Asya Schengen'i": Orta Asya ortak turist vizesi hakkında bilinenler$t$,
'excerpt', $t$Bölge ülkeleri ortak bir turist vizesini — Silk Visa'yı — yeniden tartışıyor. Fikrin hangi aşamada olduğunu, önündeki engelleri ve bugün tek bir yolculukta birkaç ülkeyi nasıl gezebileceğinizi anlatıyoruz.$t$,
'body', $t$Tek vizeyle Özbekistan, Kazakistan, Kırgızistan ve komşu ülkeleri gezmek. "Asya Schengen'i" ya da Silk Visa fikri bölgede yıllardır konuşuluyor — ve 2026'da yeniden gündemde.

## Fikir nereden çıktı
Orta Asya için ortak turist vizesini ilk kez 2018'de Kazakistan önerdi. Konu daha sonra birkaç kez geri plana düştü. 31 Temmuz 2026'da Kırgızistan Cumhurbaşkanı Sadır Caparov fikri yeniden gündeme getirdi; Özbekistan ve Kazakistan girişimi destekledi. Ağustos'ta Oş'taki bir forumda sınırlarda turistler için "yeşil koridorlar" ele alındı.

## Engeller neler
Ortak vize henüz yok. Başlıca konular güvenlik kurumları arasındaki koordinasyon ve ülkeler arasında yolcu verilerinin paylaşımı. Bu nedenle bir başlangıç tarihi açıklanmadı.

![Kırgızistan'daki Song-Köl Gölü — yaklaşık 3.000 metrede yurtlar. Fotoğraf: Ninara, CC BY 2.0](https://tgstraveluz.com/img/blog/song-kul.jpg)

## Bölge neden bu yönde ilerliyor
Orta Asya'da turizm hızla büyüyor. WTTC verilerine göre turizmin bölge ekonomisine katkısı 2020'de 6,7 milyar dolardan 2025'te 20,1 milyar dolara yükseldi. Giderek daha fazla gezgin Semerkant'ı, Kırgızistan'ın dağ göllerini ve Pamir'i tek bir yolculukta görmek istiyor.

## Şu anda önemli olanlar
- Birçok vatandaşlık için Özbekistan, Kazakistan ve Kırgızistan'a giriş zaten vizesiz ya da e-vize ile.
- Tacikistan'da Dağlık Badahşan bölgesi (Pamir) için ayrı bir GBAO izni gerekir; Zorkul ve Sarez gölleri gibi bazı yerler için ülke içinde alınan ek izinler de gerekir.
- Kurallar ülkeye ve vatandaşlığa göre değişir — rotanız için kontrol ederiz.

![Tacikistan'da Pamir Yolu. Fotoğraf: Benoît Vicart, CC0](https://tgstraveluz.com/img/blog/pamir.jpg)

## TGS Travel ile birkaç ülke, tek yolculuk
Ortak vizeyi beklemenize gerek yok. Orta Asya'da birkaç ülkeyi kapsayan rotaları şimdiden hazırlıyoruz: sınır geçişleri, vizeler ve izinler, tüm yol boyunca rehberler ve oteller. Silk Visa ile ilgili haber çıktığında blogda paylaşacağız.

Kaynaklar: Asia-Plus (16 Eylül 2026), Kabar, The Times of Central Asia, WTTC.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();

-- 3) Въезд в Узбекистан в 2026 году
insert into public.posts (slug, status, cover_image, published_at, content)
values (
'uzbekistan-entry-2026',
'published',
'https://tgstraveluz.com/img/blog/bukhara-entry.jpg',
'2026-12-08 12:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$Въезд в Узбекистан в 2026 году: безвиз, электронная виза и регистрация$t$,
'excerpt', $t$Нужна ли виза в Узбекистан, как оформить e-Visa и что такое регистрация — коротко о правилах въезда для туристов в 2026 году.$t$,
'body', $t$Узбекистан за последние годы стал одной из самых открытых стран региона. Для большинства туристов поездка начинается без посольств и долгих оформлений.

## Безвизовый въезд
Граждане многих стран могут находиться в Узбекистане без визы до 30 дней — в их числе большинство стран Европейского союза, Великобритания, Япония и Южная Корея. С 1 января 2026 года безвизовый режим на 30 дней действует и для граждан США. Для граждан стран СНГ сроки безвизового пребывания обычно больше. Список стран и сроки зависят от гражданства — уточните у нас перед покупкой билетов.

## Электронная виза
Если для вашего гражданства безвиз не предусмотрен, в большинстве случаев можно оформить электронную визу через официальный портал. Заявка подаётся онлайн, готовая виза приходит на почту — её достаточно распечатать. Мы поможем подать заявку и проверим, чтобы в анкете не было ошибок.

![Регистан в Самарканде. Фото: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Безвизовый транзит
Граждане ряда стран могут провести в Узбекистане до 5 дней без визы, если летят транзитом и имеют билет в третью страну. Это удобно, чтобы по пути увидеть Ташкент или даже Самарканд.

## Регистрация
Иностранцы должны быть зарегистрированы по месту пребывания. Если вы живёте в гостинице, она оформляет регистрацию сама. Если останавливаетесь у друзей или в квартире — регистрацию нужно сделать отдельно, и мы подскажем, как.

## Что ещё взять в дорогу
- Паспорт, действующий на весь срок поездки (лучше с запасом)
- Медицинскую страховку
- Немного наличных: карты принимают в городах, но на базарах и в сёлах нужны сумы

Правила въезда могут меняться. Перед поездкой TGS Travel проверит актуальные требования для вашего гражданства, оформит визу, если она нужна, и забронирует гостиницы с регистрацией.

Источники: Узбектуризм, портал gov.uz, The Diplomat.$t$),
'en', jsonb_build_object(
'title', $t$Entering Uzbekistan in 2026: visa-free travel, e-Visa and registration$t$,
'excerpt', $t$Do you need a visa for Uzbekistan, how do you get an e-Visa and what is registration? A short guide to entry rules for tourists in 2026.$t$,
'body', $t$In recent years Uzbekistan has become one of the most open countries in the region. For most tourists, the trip starts without embassy visits or lengthy paperwork.

## Visa-free entry
Citizens of many countries can stay in Uzbekistan without a visa for up to 30 days — including most European Union countries, the United Kingdom, Japan and South Korea. Since 1 January 2026, US citizens can also visit visa-free for 30 days. Citizens of CIS countries usually get longer visa-free stays. The list of countries and the length of stay depend on your nationality — check with us before buying tickets.

## E-Visa
If your nationality does not qualify for visa-free entry, in most cases you can apply for an electronic visa through the official portal. The application is filed online and the visa arrives by email — just print it out. We will help you apply and make sure the form has no mistakes.

![The Registan in Samarkand. Photo: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Visa-free transit
Citizens of a number of countries can spend up to 5 days in Uzbekistan without a visa when transiting with an onward ticket to a third country. It is a handy way to see Tashkent or even Samarkand along the way.

## Registration
Foreign visitors must be registered at their place of stay. If you stay at a hotel, the hotel registers you automatically. If you stay with friends or in an apartment, registration has to be done separately — we will explain how.

## What else to bring
- A passport valid for the whole trip (preferably with some margin)
- Travel health insurance
- Some cash: cards are accepted in cities, but bazaars and villages need sum

Entry rules may change. Before your trip, TGS Travel will check the current requirements for your nationality, arrange a visa if you need one, and book hotels that handle registration.

Sources: Uzbektourism, gov.uz, The Diplomat.$t$),
'fr', jsonb_build_object(
'title', $t$Entrer en Ouzbékistan en 2026 : sans visa, e-Visa et enregistrement$t$,
'excerpt', $t$Faut-il un visa pour l'Ouzbékistan, comment obtenir un e-Visa et qu'est-ce que l'enregistrement ? Petit guide des règles d'entrée pour les touristes en 2026.$t$,
'body', $t$Ces dernières années, l'Ouzbékistan est devenu l'un des pays les plus ouverts de la région. Pour la plupart des touristes, le voyage commence sans passer par l'ambassade ni par de longues formalités.

## Entrée sans visa
Les ressortissants de nombreux pays peuvent séjourner en Ouzbékistan sans visa jusqu'à 30 jours — dont la plupart des pays de l'Union européenne, le Royaume-Uni, le Japon et la Corée du Sud. Depuis le 1er janvier 2026, les citoyens américains en bénéficient aussi pour 30 jours. Les ressortissants des pays de la CEI ont généralement des séjours sans visa plus longs. La liste des pays et la durée dépendent de votre nationalité — vérifiez avec nous avant d'acheter vos billets.

## E-Visa
Si votre nationalité n'est pas exemptée, vous pouvez dans la plupart des cas demander un visa électronique sur le portail officiel. La demande se fait en ligne et le visa arrive par e-mail — il suffit de l'imprimer. Nous vous aidons à déposer la demande et vérifions qu'il n'y a pas d'erreur dans le formulaire.

![Le Registan à Samarcande. Photo : Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Transit sans visa
Les ressortissants de plusieurs pays peuvent passer jusqu'à 5 jours en Ouzbékistan sans visa en transit, avec un billet vers un pays tiers. Pratique pour découvrir Tachkent, voire Samarcande, en chemin.

## Enregistrement
Les visiteurs étrangers doivent être enregistrés sur leur lieu de séjour. À l'hôtel, l'établissement s'en charge automatiquement. Chez des amis ou en appartement, l'enregistrement se fait à part — nous vous expliquerons comment.

## À prévoir aussi
- Un passeport valide pour tout le voyage (de préférence avec une marge)
- Une assurance santé voyage
- Un peu d'espèces : les cartes sont acceptées en ville, mais les bazars et les villages demandent des soums

Les règles d'entrée peuvent changer. Avant votre départ, TGS Travel vérifie les conditions en vigueur pour votre nationalité, s'occupe du visa si nécessaire et réserve des hôtels qui gèrent l'enregistrement.

Sources : Uzbektourism, gov.uz, The Diplomat.$t$),
'de', jsonb_build_object(
'title', $t$Einreise nach Usbekistan 2026: visumfrei, E-Visum und Registrierung$t$,
'excerpt', $t$Braucht man ein Visum für Usbekistan, wie bekommt man ein E-Visum und was bedeutet Registrierung? Ein kurzer Überblick über die Einreiseregeln für Touristen 2026.$t$,
'body', $t$Usbekistan ist in den letzten Jahren zu einem der offensten Länder der Region geworden. Für die meisten Touristen beginnt die Reise ohne Botschaftsbesuch und lange Formalitäten.

## Visumfreie Einreise
Staatsangehörige vieler Länder können sich bis zu 30 Tage ohne Visum in Usbekistan aufhalten — darunter die meisten EU-Staaten, Großbritannien, Japan und Südkorea. Seit dem 1. Januar 2026 gilt die visumfreie Einreise für 30 Tage auch für US-Bürger. Bürger der GUS-Staaten dürfen meist länger visumfrei bleiben. Welche Länder und welche Fristen gelten, hängt von Ihrer Staatsangehörigkeit ab — fragen Sie uns vor dem Ticketkauf.

## E-Visum
Wenn für Ihre Staatsangehörigkeit keine Visumfreiheit gilt, können Sie in den meisten Fällen ein elektronisches Visum über das offizielle Portal beantragen. Der Antrag läuft online, das Visum kommt per E-Mail — einfach ausdrucken. Wir helfen beim Antrag und prüfen das Formular auf Fehler.

![Der Registan in Samarkand. Foto: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Visumfreier Transit
Staatsangehörige einer Reihe von Ländern dürfen im Transit mit einem Weiterflugticket in ein Drittland bis zu 5 Tage ohne Visum in Usbekistan bleiben. So lassen sich unterwegs Taschkent oder sogar Samarkand entdecken.

## Registrierung
Ausländische Besucher müssen an ihrem Aufenthaltsort registriert sein. Im Hotel übernimmt das Hotel die Registrierung automatisch. Wer bei Freunden oder in einer Wohnung übernachtet, muss sich gesondert registrieren — wir erklären, wie.

## Was Sie außerdem brauchen
- Einen Reisepass, der für die gesamte Reise gültig ist (am besten mit Reserve)
- Eine Reisekrankenversicherung
- Etwas Bargeld: In Städten werden Karten akzeptiert, auf Basaren und in Dörfern braucht man Sum

Die Einreiseregeln können sich ändern. Vor Ihrer Reise prüft TGS Travel die aktuellen Bestimmungen für Ihre Staatsangehörigkeit, kümmert sich bei Bedarf um das Visum und bucht Hotels, die die Registrierung übernehmen.

Quellen: Uzbektourism, gov.uz, The Diplomat.$t$),
'tr', jsonb_build_object(
'title', $t$2026'da Özbekistan'a giriş: vizesiz seyahat, e-vize ve kayıt$t$,
'excerpt', $t$Özbekistan için vize gerekir mi, e-vize nasıl alınır, kayıt ne demek? 2026'da turistler için giriş kurallarına kısa bir bakış.$t$,
'body', $t$Özbekistan son yıllarda bölgenin en açık ülkelerinden biri haline geldi. Çoğu turist için yolculuk konsolosluk ziyareti ve uzun işlemler olmadan başlıyor.

## Vizesiz giriş
Birçok ülkenin vatandaşları Özbekistan'da 30 güne kadar vizesiz kalabiliyor — bunlar arasında Avrupa Birliği ülkelerinin çoğu, Birleşik Krallık, Japonya ve Güney Kore var. 1 Ocak 2026'dan itibaren ABD vatandaşları için de 30 günlük vizesiz giriş geçerli. BDT ülkeleri vatandaşları için vizesiz kalış süresi genellikle daha uzun. Ülke listesi ve süreler vatandaşlığınıza göre değişir — bilet almadan önce bize danışın.

## E-vize
Vatandaşlığınız vizesiz girişe uygun değilse, çoğu durumda resmi portal üzerinden elektronik vize alabilirsiniz. Başvuru çevrimiçi yapılır, vize e-postayla gelir — çıktısını almanız yeterli. Başvuruda yardımcı olur, formda hata olmadığını kontrol ederiz.

![Semerkant'taki Registan. Fotoğraf: Bernard Gagnon, CC0](https://tgstraveluz.com/img/blog/tourism-2027.jpg)

## Vizesiz transit
Bazı ülkelerin vatandaşları, üçüncü bir ülkeye devam bileti ile transit geçerken Özbekistan'da 5 güne kadar vizesiz kalabilir. Yol üstünde Taşkent'i, hatta Semerkant'ı görmek için ideal.

## Kayıt
Yabancı ziyaretçilerin kaldıkları yerde kayıtlı olması gerekir. Otelde kalıyorsanız kaydı otel otomatik olarak yapar. Arkadaşlarınızda ya da bir dairede kalıyorsanız kaydın ayrıca yapılması gerekir — nasıl yapılacağını anlatırız.

## Yanınıza almanız gerekenler
- Tüm seyahat boyunca geçerli bir pasaport (tercihen biraz süre payıyla)
- Seyahat sağlık sigortası
- Biraz nakit: şehirlerde kart geçiyor, ancak pazarlarda ve köylerde som gerekir

Giriş kuralları değişebilir. Yolculuğunuzdan önce TGS Travel vatandaşlığınız için güncel koşulları kontrol eder, gerekirse vizeyle ilgilenir ve kaydı yapan otelleri ayırtır.

Kaynaklar: Uzbektourism, gov.uz, The Diplomat.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();

-- 4) Навруз 2027 в Узбекистане
insert into public.posts (slug, status, cover_image, published_at, content)
values (
'navruz-2027',
'published',
'https://tgstraveluz.com/img/blog/sumalak-kazan.jpg',
'2026-12-08 11:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$Навруз 2027 в Узбекистане: как встретить весну на Шёлковом пути$t$,
'excerpt', $t$21 марта Узбекистан празднует Навруз — восточный Новый год и праздник весны. Рассказываем, что такое сумаляк, где увидеть праздник и почему стоит планировать весеннюю поездку уже сейчас.$t$,
'body', $t$Навруз — один из самых любимых праздников в Узбекистане и во всей Центральной Азии. Его отмечают 21 марта, в день весеннего равноденствия, и это не просто выходной: страна встречает весну, обновление и новый год по древнему календарю. Навруз внесён ЮНЕСКО в список нематериального культурного наследия человечества.

## Сумаляк — главное блюдо праздника
Сумаляк готовят из проросшей пшеницы, муки и масла в огромном казане. Варят его всю ночь, по очереди помешивая, — обычно этим занимаются женщины из махалли, с песнями и разговорами до утра. Получается густая сладковатая масса без сахара. Считается, что тот, кто попробует сумаляк, будет здоров весь год.

![Сумаляк варят в казане на открытом огне. Фото: Firespeaker, CC BY-SA 3.0](https://tgstraveluz.com/img/blog/sumalak-kazan.jpg)

## Как празднуют
- Народные гуляния в парках и махаллях, музыка и танцы
- Выступления бахши — народных сказителей и музыкантов
- Национальные игры, скачки и кураш (узбекская борьба)
- Весенние блюда: сумаляк, халим, самса с зеленью

![Бахши на празднике Навруз в Сурхандарьинской области. Фото: Bekipediya, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/navruz-bakhshi.jpg)

## Почему весна — лучшее время для поездки
В марте — апреле в Узбекистане тепло, но ещё не жарко, цветут сады, а горы вокруг Ташкента зеленеют. Это идеальное время для Самарканда, Бухары и Хивы. И в 2027 году — Международном году устойчивого и жизнестойкого туризма — в стране ждут особенно много гостей.

![Сумаляк почти готов. Фото: Mirzoulugʻbek, CC0](https://tgstraveluz.com/img/blog/sumalak.jpg)

## Встретим Навруз вместе
Весенние даты и гостиницы на Навруз разбирают заранее. TGS Travel соберёт для вас маршрут на праздник: участие в приготовлении сумаляка, народные гуляния, лучшие города Шёлкового пути. Напишите нам — и мы спланируем вашу весеннюю поездку.$t$),
'en', jsonb_build_object(
'title', $t$Navruz 2027 in Uzbekistan: welcoming spring on the Silk Road$t$,
'excerpt', $t$On 21 March Uzbekistan celebrates Navruz — the Persian New Year and the festival of spring. What sumalak is, where to see the celebrations and why it is worth planning a spring trip now.$t$,
'body', $t$Navruz is one of the most beloved holidays in Uzbekistan and all of Central Asia. It is celebrated on 21 March, at the spring equinox, and it is more than a day off: the country welcomes spring, renewal and the new year of an ancient calendar. Navruz is inscribed on UNESCO's list of the Intangible Cultural Heritage of Humanity.

## Sumalak — the festive dish
Sumalak is made from sprouted wheat, flour and oil in a huge kazan. It cooks all night, with people taking turns to stir — usually the women of the mahalla, singing and talking until morning. The result is a thick, naturally sweet paste with no added sugar. It is said that whoever tastes sumalak will be healthy all year.

![Sumalak cooking in a kazan over an open fire. Photo: Firespeaker, CC BY-SA 3.0](https://tgstraveluz.com/img/blog/sumalak-kazan.jpg)

## How it is celebrated
- Festivities in parks and neighbourhoods, music and dancing
- Performances by bakhshi — folk storytellers and musicians
- Traditional games, horse races and kurash (Uzbek wrestling)
- Spring dishes: sumalak, halim, samsa with fresh greens

![A bakhshi at a Navruz celebration in the Surkhandarya region. Photo: Bekipediya, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/navruz-bakhshi.jpg)

## Why spring is the best time to go
In March and April Uzbekistan is warm but not yet hot, orchards are in bloom and the mountains around Tashkent turn green. It is the perfect time for Samarkand, Bukhara and Khiva. And in 2027 — the International Year of Sustainable and Resilient Tourism — the country expects especially many visitors.

![Sumalak almost ready. Photo: Mirzoulugʻbek, CC0](https://tgstraveluz.com/img/blog/sumalak.jpg)

## Celebrate Navruz with us
Spring dates and hotels around Navruz book up early. TGS Travel will put together a holiday itinerary for you: joining in the sumalak cooking, folk festivities and the best Silk Road cities. Get in touch — we will plan your spring trip.$t$),
'fr', jsonb_build_object(
'title', $t$Navrouz 2027 en Ouzbékistan : fêter le printemps sur la Route de la soie$t$,
'excerpt', $t$Le 21 mars, l'Ouzbékistan célèbre Navrouz — le Nouvel An persan et la fête du printemps. Ce qu'est le soumalak, où voir les festivités et pourquoi préparer dès maintenant un voyage au printemps.$t$,
'body', $t$Navrouz est l'une des fêtes les plus aimées en Ouzbékistan et dans toute l'Asie centrale. On la célèbre le 21 mars, à l'équinoxe de printemps, et c'est bien plus qu'un jour férié : le pays accueille le printemps, le renouveau et le nouvel an d'un calendrier ancien. Navrouz est inscrit par l'UNESCO au patrimoine culturel immatériel de l'humanité.

## Le soumalak, plat de la fête
Le soumalak se prépare avec du blé germé, de la farine et de l'huile dans un immense kazan. Il cuit toute la nuit, chacun remuant à tour de rôle — en général les femmes du quartier, qui chantent et discutent jusqu'au matin. On obtient une pâte épaisse, naturellement sucrée, sans sucre ajouté. On dit que celui qui goûte le soumalak sera en bonne santé toute l'année.

![Le soumalak cuit dans un kazan sur un feu de bois. Photo : Firespeaker, CC BY-SA 3.0](https://tgstraveluz.com/img/blog/sumalak-kazan.jpg)

## Comment on fête Navrouz
- Fêtes populaires dans les parcs et les quartiers, musique et danses
- Spectacles de bakhshi, conteurs et musiciens traditionnels
- Jeux traditionnels, courses de chevaux et kourach (lutte ouzbèke)
- Plats de printemps : soumalak, halim, samsa aux herbes fraîches

![Un bakhshi lors de la fête de Navrouz dans la région de Sourkhandaria. Photo : Bekipediya, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/navruz-bakhshi.jpg)

## Pourquoi le printemps est la meilleure saison
En mars et avril, il fait doux en Ouzbékistan sans encore faire chaud, les vergers sont en fleurs et les montagnes autour de Tachkent verdissent. C'est le moment idéal pour Samarcande, Boukhara et Khiva. Et en 2027 — Année internationale du tourisme durable et résilient — le pays attend particulièrement beaucoup de visiteurs.

![Le soumalak presque prêt. Photo : Mirzoulugʻbek, CC0](https://tgstraveluz.com/img/blog/sumalak.jpg)

## Fêtons Navrouz ensemble
Les dates et les hôtels autour de Navrouz se réservent tôt. TGS Travel vous prépare un itinéraire pour la fête : participation à la préparation du soumalak, festivités populaires et les plus belles villes de la Route de la soie. Écrivez-nous — nous organiserons votre voyage de printemps.$t$),
'de', jsonb_build_object(
'title', $t$Navruz 2027 in Usbekistan: den Frühling an der Seidenstraße feiern$t$,
'excerpt', $t$Am 21. März feiert Usbekistan Navruz — das persische Neujahr und Frühlingsfest. Was Sumalak ist, wo man die Feiern erlebt und warum man die Frühlingsreise schon jetzt planen sollte.$t$,
'body', $t$Navruz ist eines der beliebtesten Feste in Usbekistan und ganz Zentralasien. Es wird am 21. März zur Frühlings-Tagundnachtgleiche gefeiert und ist mehr als ein freier Tag: Das Land begrüßt den Frühling, die Erneuerung und das neue Jahr nach einem uralten Kalender. Navruz steht auf der UNESCO-Liste des immateriellen Kulturerbes der Menschheit.

## Sumalak — das Festgericht
Sumalak wird aus gekeimtem Weizen, Mehl und Öl in einem riesigen Kasan gekocht. Die ganze Nacht über wird abwechselnd gerührt — meist von den Frauen der Mahalla, die bis zum Morgen singen und erzählen. Das Ergebnis ist eine dicke, von Natur aus süße Masse ganz ohne Zucker. Es heißt, wer Sumalak kostet, bleibt das ganze Jahr gesund.

![Sumalak wird im Kasan über offenem Feuer gekocht. Foto: Firespeaker, CC BY-SA 3.0](https://tgstraveluz.com/img/blog/sumalak-kazan.jpg)

## So wird gefeiert
- Volksfeste in Parks und Wohnvierteln, Musik und Tanz
- Auftritte von Bachschi — traditionellen Erzählern und Musikern
- Traditionelle Spiele, Pferderennen und Kurasch (usbekisches Ringen)
- Frühlingsgerichte: Sumalak, Halim, Samsa mit frischen Kräutern

![Ein Bachschi beim Navruz-Fest in der Region Surchandarja. Foto: Bekipediya, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/navruz-bakhshi.jpg)

## Warum der Frühling die beste Reisezeit ist
Im März und April ist es in Usbekistan warm, aber noch nicht heiß, die Obstgärten blühen und die Berge rund um Taschkent werden grün. Die perfekte Zeit für Samarkand, Buchara und Chiwa. Und 2027 — im Internationalen Jahr des nachhaltigen und resilienten Tourismus — erwartet das Land besonders viele Gäste.

![Sumalak ist fast fertig. Foto: Mirzoulugʻbek, CC0](https://tgstraveluz.com/img/blog/sumalak.jpg)

## Feiern Sie Navruz mit uns
Frühlingstermine und Hotels rund um Navruz sind früh ausgebucht. TGS Travel stellt Ihnen eine Festtagsroute zusammen: Mitkochen beim Sumalak, Volksfeste und die schönsten Städte der Seidenstraße. Schreiben Sie uns — wir planen Ihre Frühlingsreise.$t$),
'tr', jsonb_build_object(
'title', $t$Özbekistan'da Nevruz 2027: İpek Yolu'nda baharı karşılamak$t$,
'excerpt', $t$21 Mart'ta Özbekistan Nevruz'u kutluyor — doğunun yeni yılı ve bahar bayramı. Sümelek nedir, kutlamalar nerede görülür ve bahar gezisini neden şimdiden planlamalısınız, anlatıyoruz.$t$,
'body', $t$Nevruz, Özbekistan'da ve tüm Orta Asya'da en sevilen bayramlardan biri. 21 Mart'ta, ilkbahar ekinoksunda kutlanır ve sıradan bir tatil günü değildir: ülke baharı, yenilenmeyi ve kadim bir takvime göre yeni yılı karşılar. Nevruz, UNESCO İnsanlığın Somut Olmayan Kültürel Mirası listesinde yer alıyor.

## Sümelek — bayramın baş tacı
Sümelek (sumalak), filizlenmiş buğday, un ve yağla dev bir kazanda pişirilir. Bütün gece sırayla karıştırılır — genellikle mahallenin kadınları sabaha kadar şarkı söyleyip sohbet ederek. Ortaya şeker eklenmeden doğal olarak tatlı, koyu bir karışım çıkar. Sümelek tadan kişinin bütün yıl sağlıklı olacağına inanılır.

![Açık ateşte kazanda pişen sümelek. Fotoğraf: Firespeaker, CC BY-SA 3.0](https://tgstraveluz.com/img/blog/sumalak-kazan.jpg)

## Nasıl kutlanır
- Parklarda ve mahallelerde halk şenlikleri, müzik ve dans
- Bahşi adı verilen halk ozanlarının ve müzisyenlerin gösterileri
- Geleneksel oyunlar, at yarışları ve kuraş (Özbek güreşi)
- Bahar yemekleri: sümelek, halim, taze otlu samsa

![Surhanderya bölgesinde Nevruz kutlamasında bir bahşi. Fotoğraf: Bekipediya, CC BY-SA 4.0](https://tgstraveluz.com/img/blog/navruz-bakhshi.jpg)

## Bahar neden en iyi zaman
Mart ve nisanda Özbekistan'da hava ılık ama henüz sıcak değil, meyve bahçeleri çiçek açıyor ve Taşkent çevresindeki dağlar yeşilleniyor. Semerkant, Buhara ve Hive için mükemmel bir dönem. Üstelik 2027 — Uluslararası Sürdürülebilir ve Dayanıklı Turizm Yılı — ülke özellikle çok sayıda misafir bekliyor.

![Sümelek neredeyse hazır. Fotoğraf: Mirzoulugʻbek, CC0](https://tgstraveluz.com/img/blog/sumalak.jpg)

## Nevruz'u birlikte kutlayalım
Nevruz dönemindeki bahar tarihleri ve oteller erkenden doluyor. TGS Travel sizin için bir bayram rotası hazırlar: sümelek pişirmeye katılım, halk şenlikleri ve İpek Yolu'nun en güzel şehirleri. Bize yazın — bahar gezinizi planlayalım.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();

select slug, status, published_at from public.posts order by published_at desc limit 8;
