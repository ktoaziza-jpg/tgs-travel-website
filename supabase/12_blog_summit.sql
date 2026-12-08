-- Статья в блог (5 языков): Международный саммит по экотуризму и устойчивому туризму в Ташкенте,
-- который TGS Travel провёл вместе с Комитетом по туризму Республики Узбекистан (26 августа 2026).
-- Запустить один раз в Supabase → SQL Editor. Можно повторно — статья обновится, а не задвоится.
-- Фото лежат на сайте в папке img/blog — они появятся после Commit + Push в GitHub Desktop.

insert into public.posts (slug, status, cover_image, published_at, content)
values (
'tashkent-ecotourism-summit-2026',
'published',
'https://tgstraveluz.com/img/blog/summit-opening.jpg',
'2026-12-08 15:00+05',
jsonb_build_object(
'ru', jsonb_build_object(
'title', $t$TGS Travel и Комитет по туризму Узбекистана провели в Ташкенте Международный саммит по экотуризму$t$,
'excerpt', $t$26 августа 2026 года Узбекистан впервые принял Международный саммит по экотуризму и устойчивому туризму. Около 100 туроператоров из более чем 20 стран, B2B-встречи и ознакомительные туры — рассказываем, как это было.$t$,
'body', $t$26 августа 2026 года в Ташкенте прошёл Международный саммит по экотуризму и устойчивому туризму. Его организовали Комитет по туризму Республики Узбекистан, Международная ассоциация экотуризма и TGS Travel. Для нашей команды это событие стало важной вехой: мы выступили соорганизатором крупного международного мероприятия вместе с государственным органом, который отвечает за развитие туризма в стране.

## Впервые в Узбекистане
Раньше саммит проводился в крупных туристических странах — Турции, Египте, Вьетнаме и Танзании. В 2026 году его впервые принял Узбекистан. Это знак того, что страна становится заметным игроком на международной туристической карте.

![Пленарная сессия саммита. Фото: Комитет по туризму Республики Узбекистан](https://tgstraveluz.com/img/blog/summit-hall.jpg)

## Кто участвовал
- Около 100 крупных туроператоров и представителей туристических компаний
- Представители государственного и частного сектора
- Эксперты отрасли из более чем 20 стран

С приветственным словом на открытии выступили заместитель председателя Комитета по туризму Санжар Таджиев и Муртаза Календер — генеральный директор группы компаний TravelShop и президент Стамбульской туристической ассоциации. Международные эксперты, среди них Анис Сехили (рынок Ближнего Востока и Северной Африки) и профессор Бергамского университета Роберто Гарибальди, рассказали о трендах устойчивого туризма, новых турпродуктах и лучшей мировой практике.

## О чём говорили
Участникам представили туристический потенциал Узбекистана, возможности для развития экотуризма и реформы в отрасли. В центре внимания — устойчивый туризм, бережное использование природных ресурсов и расширение международного сотрудничества.

![B2B-встречи туроператоров. Фото: Комитет по туризму Республики Узбекистан](https://tgstraveluz.com/img/blog/summit-b2b.jpg)

## B2B-встречи и новые партнёрства
Важной частью саммита стали B2B-встречи — переговоры между иностранными и узбекскими туроператорами. По их итогам были достигнуты практические договорённости о новых партнёрствах и совместных туристических проектах. После основной программы иностранные гости отправились в ознакомительные туры по Ташкенту, Самарканду и Бухаре.

![Участники саммита. Фото: Комитет по туризму Республики Узбекистан](https://tgstraveluz.com/img/blog/summit-group.jpg)

## Что это значит для наших клиентов
Организовать международный саммит вместе с государственным Комитетом по туризму может только компания с опытом, надёжной репутацией и сильной командой. Мы знаем Узбекистан изнутри, работаем с лучшими гостиницами, гидами и партнёрами и продолжаем расширять сотрудничество с туроператорами из разных стран. Путешествуя с TGS Travel, вы выбираете команду, которой доверяют и государство, и профессионалы отрасли.

Источник: официальная новость Комитета по туризму Республики Узбекистан на портале gov.uz (gov.uz/ru/uzbektourism/news/view/210967), 26 августа 2026 года.$t$),
'en', jsonb_build_object(
'title', $t$TGS Travel and Uzbekistan's Tourism Committee host the International Summit on Ecotourism in Tashkent$t$,
'excerpt', $t$On 26 August 2026 Uzbekistan hosted the International Summit on Ecotourism and Sustainable Tourism for the first time. Around 100 tour operators from more than 20 countries, B2B meetings and familiarization tours — here is how it went.$t$,
'body', $t$On 26 August 2026, Tashkent hosted the International Summit on Ecotourism and Sustainable Tourism. It was organized by the Tourism Committee of the Republic of Uzbekistan, the International Ecotourism Association and TGS Travel. For our team it was a milestone: we co-organized a major international event together with the government body responsible for tourism development in the country.

## A first for Uzbekistan
The summit was previously held in major tourism destinations such as Türkiye, Egypt, Vietnam and Tanzania. In 2026 Uzbekistan hosted it for the first time — a sign that the country is becoming a notable player on the international tourism map.

![The summit's plenary session. Photo: Tourism Committee of the Republic of Uzbekistan](https://tgstraveluz.com/img/blog/summit-hall.jpg)

## Who took part
- Around 100 major tour operators and tourism company representatives
- Public and private sector stakeholders
- Industry experts from more than 20 countries

Welcoming remarks at the opening were delivered by Sandjar Tadjiyev, Deputy Chairman of the Tourism Committee, and Murtaza Kalender, CEO of TravelShop Group of Companies and President of the Istanbul Tourism Association. International experts, including Anis Sehili (Middle East and North Africa market) and Roberto Garibaldi, Professor at the University of Bergamo, spoke about sustainable tourism trends, new tourism products and international best practices.

## What was discussed
Participants were introduced to Uzbekistan's tourism potential, opportunities for ecotourism development and ongoing reforms in the sector. The focus was on sustainable tourism, the responsible use of natural resources and expanding international cooperation.

![B2B meetings between tour operators. Photo: Tourism Committee of the Republic of Uzbekistan](https://tgstraveluz.com/img/blog/summit-b2b.jpg)

## B2B meetings and new partnerships
A key part of the summit was a series of B2B meetings — negotiations between international and Uzbek tour operators. They resulted in practical agreements on new partnerships and joint tourism projects. After the main programme, international guests set off on familiarization tours of Tashkent, Samarkand and Bukhara.

![Summit participants. Photo: Tourism Committee of the Republic of Uzbekistan](https://tgstraveluz.com/img/blog/summit-group.jpg)

## What it means for our clients
Only a company with experience, a solid reputation and a strong team can co-organize an international summit with the state Tourism Committee. We know Uzbekistan from the inside, work with the best hotels, guides and partners, and keep expanding our cooperation with tour operators around the world. When you travel with TGS Travel, you choose a team trusted by both the state and industry professionals.

Source: official news release of the Tourism Committee of the Republic of Uzbekistan on gov.uz (gov.uz/en/uzbektourism/news/view/210967), 26 August 2026.$t$),
'fr', jsonb_build_object(
'title', $t$TGS Travel et le Comité du tourisme d'Ouzbékistan organisent à Tachkent le Sommet international sur l'écotourisme$t$,
'excerpt', $t$Le 26 août 2026, l'Ouzbékistan a accueilli pour la première fois le Sommet international sur l'écotourisme et le tourisme durable. Une centaine de voyagistes de plus de 20 pays, des rencontres B2B et des voyages de familiarisation — retour sur l'événement.$t$,
'body', $t$Le 26 août 2026, Tachkent a accueilli le Sommet international sur l'écotourisme et le tourisme durable, organisé par le Comité du tourisme de la République d'Ouzbékistan, l'Association internationale d'écotourisme et TGS Travel. Pour notre équipe, c'est une étape importante : nous avons co-organisé un grand événement international aux côtés de l'organisme public chargé du développement du tourisme dans le pays.

## Une première pour l'Ouzbékistan
Le sommet s'était tenu jusqu'ici dans de grandes destinations touristiques comme la Turquie, l'Égypte, le Vietnam et la Tanzanie. En 2026, l'Ouzbékistan l'a accueilli pour la première fois — signe que le pays devient un acteur remarqué sur la carte du tourisme international.

![La séance plénière du sommet. Photo : Comité du tourisme de la République d'Ouzbékistan](https://tgstraveluz.com/img/blog/summit-hall.jpg)

## Les participants
- Une centaine de grands voyagistes et représentants d'agences
- Des acteurs des secteurs public et privé
- Des experts venus de plus de 20 pays

À l'ouverture, des allocutions de bienvenue ont été prononcées par Sandjar Tadjiyev, vice-président du Comité du tourisme, et Murtaza Kalender, PDG du groupe TravelShop et président de l'Association du tourisme d'Istanbul. Des experts internationaux, dont Anis Sehili (marché Moyen-Orient et Afrique du Nord) et Roberto Garibaldi, professeur à l'Université de Bergame, ont présenté les tendances du tourisme durable, de nouveaux produits et les meilleures pratiques internationales.

## Les thèmes abordés
Les participants ont découvert le potentiel touristique de l'Ouzbékistan, les possibilités de développement de l'écotourisme et les réformes en cours. L'accent a été mis sur le tourisme durable, l'utilisation responsable des ressources naturelles et le développement de la coopération internationale.

![Rencontres B2B entre voyagistes. Photo : Comité du tourisme de la République d'Ouzbékistan](https://tgstraveluz.com/img/blog/summit-b2b.jpg)

## Rencontres B2B et nouveaux partenariats
Les rencontres B2B entre voyagistes étrangers et ouzbeks ont été un temps fort du sommet. Elles ont abouti à des accords concrets pour de nouveaux partenariats et des projets touristiques communs. Après le programme principal, les invités internationaux sont partis en voyages de familiarisation à Tachkent, Samarcande et Boukhara.

![Les participants du sommet. Photo : Comité du tourisme de la République d'Ouzbékistan](https://tgstraveluz.com/img/blog/summit-group.jpg)

## Ce que cela signifie pour nos clients
Seule une agence expérimentée, à la réputation solide et à l'équipe forte peut co-organiser un sommet international avec le Comité national du tourisme. Nous connaissons l'Ouzbékistan de l'intérieur, travaillons avec les meilleurs hôtels, guides et partenaires, et élargissons sans cesse notre coopération avec des voyagistes du monde entier. Voyager avec TGS Travel, c'est choisir une équipe à qui l'État comme les professionnels font confiance.

Source : communiqué officiel du Comité du tourisme de la République d'Ouzbékistan sur gov.uz (gov.uz/en/uzbektourism/news/view/210967), 26 août 2026.$t$),
'de', jsonb_build_object(
'title', $t$TGS Travel und das Tourismuskomitee Usbekistans richten in Taschkent den Internationalen Ökotourismus-Gipfel aus$t$,
'excerpt', $t$Am 26. August 2026 war Usbekistan erstmals Gastgeber des Internationalen Gipfels für Ökotourismus und nachhaltigen Tourismus. Rund 100 Reiseveranstalter aus über 20 Ländern, B2B-Treffen und Informationsreisen — ein Rückblick.$t$,
'body', $t$Am 26. August 2026 fand in Taschkent der Internationale Gipfel für Ökotourismus und nachhaltigen Tourismus statt. Veranstalter waren das Tourismuskomitee der Republik Usbekistan, die International Ecotourism Association und TGS Travel. Für unser Team ein Meilenstein: Wir haben gemeinsam mit der staatlichen Behörde, die für die Tourismusentwicklung des Landes zuständig ist, eine große internationale Veranstaltung mitorganisiert.

## Eine Premiere für Usbekistan
Bisher fand der Gipfel in großen Reiseländern wie der Türkei, Ägypten, Vietnam und Tansania statt. 2026 war Usbekistan zum ersten Mal Gastgeber — ein Zeichen dafür, dass das Land auf der internationalen Tourismuskarte immer sichtbarer wird.

![Die Plenarsitzung des Gipfels. Foto: Tourismuskomitee der Republik Usbekistan](https://tgstraveluz.com/img/blog/summit-hall.jpg)

## Wer dabei war
- Rund 100 große Reiseveranstalter und Vertreter von Tourismusunternehmen
- Vertreter des öffentlichen und privaten Sektors
- Branchenexperten aus mehr als 20 Ländern

Zur Eröffnung sprachen Sandjar Tadjiyev, stellvertretender Vorsitzender des Tourismuskomitees, und Murtaza Kalender, CEO der TravelShop-Unternehmensgruppe und Präsident des Istanbuler Tourismusverbands. Internationale Experten, darunter Anis Sehili (Markt Nahost und Nordafrika) und Roberto Garibaldi, Professor an der Universität Bergamo, sprachen über Trends im nachhaltigen Tourismus, neue Reiseprodukte und internationale Best Practices.

## Die Themen
Die Teilnehmer lernten das touristische Potenzial Usbekistans, die Möglichkeiten für Ökotourismus und die laufenden Reformen der Branche kennen. Im Mittelpunkt standen nachhaltiger Tourismus, der verantwortungsvolle Umgang mit natürlichen Ressourcen und der Ausbau der internationalen Zusammenarbeit.

![B2B-Treffen der Reiseveranstalter. Foto: Tourismuskomitee der Republik Usbekistan](https://tgstraveluz.com/img/blog/summit-b2b.jpg)

## B2B-Treffen und neue Partnerschaften
Ein wichtiger Teil des Gipfels waren B2B-Treffen zwischen internationalen und usbekischen Reiseveranstaltern. Sie führten zu konkreten Vereinbarungen über neue Partnerschaften und gemeinsame Tourismusprojekte. Nach dem Hauptprogramm brachen die internationalen Gäste zu Informationsreisen nach Taschkent, Samarkand und Buchara auf.

![Teilnehmer des Gipfels. Foto: Tourismuskomitee der Republik Usbekistan](https://tgstraveluz.com/img/blog/summit-group.jpg)

## Was das für unsere Kunden bedeutet
Einen internationalen Gipfel gemeinsam mit dem staatlichen Tourismuskomitee auszurichten, gelingt nur einem Unternehmen mit Erfahrung, gutem Ruf und starkem Team. Wir kennen Usbekistan von innen, arbeiten mit den besten Hotels, Reiseleitern und Partnern und bauen die Zusammenarbeit mit Reiseveranstaltern weltweit weiter aus. Wer mit TGS Travel reist, wählt ein Team, dem Staat und Branchenprofis gleichermaßen vertrauen.

Quelle: offizielle Meldung des Tourismuskomitees der Republik Usbekistan auf gov.uz (gov.uz/en/uzbektourism/news/view/210967), 26. August 2026.$t$),
'tr', jsonb_build_object(
'title', $t$TGS Travel ve Özbekistan Turizm Komitesi, Taşkent'te Uluslararası Ekoturizm Zirvesi'ni düzenledi$t$,
'excerpt', $t$26 Ağustos 2026'da Özbekistan, Uluslararası Ekoturizm ve Sürdürülebilir Turizm Zirvesi'ne ilk kez ev sahipliği yaptı. 20'den fazla ülkeden yaklaşık 100 tur operatörü, B2B görüşmeler ve tanıtım turları — zirveden notlar.$t$,
'body', $t$26 Ağustos 2026'da Taşkent'te Uluslararası Ekoturizm ve Sürdürülebilir Turizm Zirvesi düzenlendi. Zirvenin düzenleyicileri Özbekistan Cumhuriyeti Turizm Komitesi, Uluslararası Ekoturizm Derneği ve TGS Travel oldu. Ekibimiz için bu bir dönüm noktası: ülkede turizmin gelişiminden sorumlu devlet kurumuyla birlikte büyük bir uluslararası etkinliğin ortak düzenleyicisi olduk.

## Özbekistan'da bir ilk
Zirve daha önce Türkiye, Mısır, Vietnam ve Tanzanya gibi önemli turizm destinasyonlarında yapılmıştı. 2026'da ilk kez Özbekistan ev sahipliği yaptı — bu, ülkenin uluslararası turizm haritasında giderek daha görünür hale geldiğinin bir işareti.

![Zirvenin genel oturumu. Fotoğraf: Özbekistan Cumhuriyeti Turizm Komitesi](https://tgstraveluz.com/img/blog/summit-hall.jpg)

## Kimler katıldı
- Yaklaşık 100 büyük tur operatörü ve turizm şirketi temsilcisi
- Kamu ve özel sektör temsilcileri
- 20'den fazla ülkeden sektör uzmanları

Açılışta Turizm Komitesi Başkan Yardımcısı Sancar Tadjiyev ile TravelShop Şirketler Grubu CEO'su ve İstanbul Turizm Derneği Başkanı Murtaza Kalender birer konuşma yaptı. Orta Doğu ve Kuzey Afrika pazarı uzmanı Anis Sehili ve Bergamo Üniversitesi'nden Prof. Roberto Garibaldi gibi uluslararası uzmanlar sürdürülebilir turizm trendlerini, yeni turizm ürünlerini ve dünyadaki iyi uygulamaları anlattı.

## Neler konuşuldu
Katılımcılara Özbekistan'ın turizm potansiyeli, ekoturizmin geliştirilmesi için fırsatlar ve sektördeki reformlar tanıtıldı. Odak noktası sürdürülebilir turizm, doğal kaynakların sorumlu kullanımı ve uluslararası iş birliğinin genişletilmesiydi.

![Tur operatörleri arasında B2B görüşmeler. Fotoğraf: Özbekistan Cumhuriyeti Turizm Komitesi](https://tgstraveluz.com/img/blog/summit-b2b.jpg)

## B2B görüşmeler ve yeni ortaklıklar
Zirvenin önemli bir parçası, yabancı ve Özbek tur operatörleri arasındaki B2B görüşmelerdi. Bu görüşmeler yeni ortaklıklar ve ortak turizm projeleri için somut anlaşmalarla sonuçlandı. Ana programın ardından yabancı misafirler Taşkent, Semerkant ve Buhara'ya tanıtım turlarına çıktı.

![Zirve katılımcıları. Fotoğraf: Özbekistan Cumhuriyeti Turizm Komitesi](https://tgstraveluz.com/img/blog/summit-group.jpg)

## Müşterilerimiz için anlamı
Devletin Turizm Komitesi ile birlikte uluslararası bir zirve düzenlemek ancak deneyimli, güçlü bir itibara ve ekibe sahip bir şirketin işidir. Özbekistan'ı içeriden tanıyor, en iyi oteller, rehberler ve ortaklarla çalışıyor ve dünyanın dört bir yanındaki tur operatörleriyle iş birliğimizi genişletmeye devam ediyoruz. TGS Travel ile seyahat ettiğinizde hem devletin hem de sektör profesyonellerinin güvendiği bir ekibi seçmiş olursunuz.

Kaynak: Özbekistan Cumhuriyeti Turizm Komitesi'nin gov.uz portalındaki resmi haberi (gov.uz/en/uzbektourism/news/view/210967), 26 Ağustos 2026.$t$)
)
)
on conflict (slug) do update set status = excluded.status, cover_image = excluded.cover_image, content = excluded.content, updated_at = now();

select slug, status, published_at from public.posts order by published_at desc limit 8;
