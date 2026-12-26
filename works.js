// Портфолио. Чтобы добавить работу — скопируйте один блок { ... } и поменяйте данные.
// logo — что показывать в карточке на главной (картинка логотипа, подпись, цвет свечения).
// Картинки положите в папку img/, переведите в WebP командой «python3 tools/webp.py» и впишите путь, например 'img/dental-main.webp'.
// Пустая строка '' = на сайте будет серая заглушка.
// Необязательные поля можно не писать: pack, days, task, before, results, review — тогда этот блок просто не показывается.
// langs — на каких языках сайт клиента (по умолчанию RU · UZ · EN).
window.WORKS = [
  {
    id: 'lesya-haircolor', url: 'https://lesyacolor.me',
    logo: { img: 'img/lesya-logo.webp', wide: true, glow: '#c9a46a' },
    cover: 'img/lesya-cover.webp', shot: 'img/lesya-main.webp', phones: ['img/lesya-phone-1.webp', 'img/lesya-phone-2.webp', 'img/lesya-phone-3.webp'],
    ru: { name: 'Lesya Haircolor', niche: 'Мастер-колорист', about: 'Леся — колорист из Ташкента. Окрашивание, блонд и сложные техники, а перед каждой работой диагностика волос.' },
    uz: { name: 'Lesya Haircolor', niche: 'Kolorist usta', about: 'Lesya — toshkentlik kolorist. Soch bo‘yash, blond va murakkab texnikalar, har bir ishdan oldin esa soch diagnostikasi.' },
    en: { name: 'Lesya Haircolor', niche: 'Hair colorist', about: 'Lesya is a hair colorist in Tashkent. Coloring, blonde and complex techniques, with a hair diagnosis before every session.' },
    done: {
      ru: [['Авторский дизайн', 'Тёплые тона и атмосфера под стиль мастера'], ['Три языка: RU, UZ, EN', 'Переключение одной кнопкой'], ['Услуги', 'Что входит и сколько времени занимает'], ['Диагностика волос', 'Как проходит и что оценивает мастер'], ['Правила записи', 'Предоплата, перенос и опоздания — всё понятно заранее'], ['Запись в Telegram', 'Клиент пишет мастеру в один клик']],
      uz: [['Mualliflik dizayni', 'Usta uslubiga mos iliq ranglar va kayfiyat'], ['Uchta til: RU, UZ, EN', 'Bir tugma bilan almashtirish'], ['Xizmatlar', 'Nimalar kiradi va qancha vaqt oladi'], ['Soch diagnostikasi', 'Qanday o‘tadi va usta nimani baholaydi'], ['Yozilish qoidalari', 'Oldindan to‘lov, ko‘chirish, kechikish — hammasi oldindan aniq'], ['Telegram orqali yozilish', 'Mijoz ustaga bir bosishda yozadi']],
      en: [['Custom design', 'Warm tones and a mood to match her style'], ['Three languages: RU, UZ, EN', 'Switch with one button'], ['Services', 'What’s included and how long it takes'], ['Hair diagnosis', 'How it works and what is assessed'], ['Booking rules', 'Deposit, rescheduling and lateness, clear upfront'], ['Booking in Telegram', 'Clients message her in one tap']]
    }
  },
  {
    id: 'psshop', url: 'https://psshop.uz', langs: 'RU · UZ',
    logo: { img: 'img/psshop-logo.webp', name: 'PS SHOP', glow: '#5b3cff' },
    cover: 'img/psshop-cover.webp', shot: 'img/psshop-main.webp', phones: ['img/psshop-phone-1.webp', 'img/psshop-phone-2.webp', 'img/psshop-phone-3.webp'],
    ru: { name: 'PS SHOP', niche: 'Магазин игр для PlayStation', about: 'Магазин из Ташкента: более 300 цифровых игр для PS4 и PS5, подписки PS Plus и аренда PS5. Подключают удалённо, дают гарантию и на связи 24/7.' },
    uz: { name: 'PS SHOP', niche: 'PlayStation o‘yinlari do‘koni', about: 'Toshkentdagi do‘kon: PS4 va PS5 uchun 300 dan ortiq raqamli o‘yin, PS Plus obunalari va PS5 ijarasi. Masofadan ulab beradi, kafolat beradi va 24/7 aloqada.' },
    en: { name: 'PS SHOP', niche: 'PlayStation game store', about: 'A Tashkent store with over 300 digital games for PS4 and PS5, PS Plus subscriptions and PS5 rental. Remote setup, warranty and 24/7 support.' },
    done: {
      ru: [['Каталог: более 300 игр', 'Фильтры: PS4/PS5, хиты, новинки, VR, русская озвучка'], ['Страница каждой игры', 'Обложка, версии и цены для PS4 и PS5'], ['Корзина и поиск', 'Найти игру и оформить заказ за минуту'], ['Подписки и аренда PS5', 'Отдельные разделы с ценами и условиями'], ['Чат-помощник', 'Отвечает на вопросы и помогает выбрать игру'], ['Два языка: RU и UZ', 'Переключение одной кнопкой']],
      uz: [['300 dan ortiq o‘yinli katalog', 'Filtrlar: PS4/PS5, xitlar, yangiliklar, VR, rus tilida ovoz'], ['Har bir o‘yin sahifasi', 'Muqova, PS4 va PS5 uchun versiyalar va narxlar'], ['Savat va qidiruv', 'O‘yinni topish va bir daqiqada buyurtma berish'], ['Obunalar va PS5 ijarasi', 'Narxlar va shartlar bilan alohida bo‘limlar'], ['Chat-yordamchi', 'Savollarga javob beradi va o‘yin tanlashga yordam beradi'], ['Ikki til: RU va UZ', 'Bir tugma bilan almashtirish']],
      en: [['Catalog of 300+ games', 'Filters: PS4/PS5, hits, new, VR, Russian voice-over'], ['A page for every game', 'Cover, PS4 and PS5 editions and prices'], ['Cart and search', 'Find a game and order in a minute'], ['Subscriptions and PS5 rental', 'Separate sections with prices and terms'], ['Chat assistant', 'Answers questions and helps pick a game'], ['Two languages: RU and UZ', 'Switch with one button']]
    }
  },
  {
    id: 'aroma-team', url: 'https://leadex-web.github.io/aroma-team/', langs: 'RU · UZ',
    logo: { img: 'img/aroma-logo.webp', name: 'AROMA-TEAM', sub: 'Lovely fragrance', round: true, glow: '#b03cc8' },
    cover: 'img/aroma-cover.webp', shot: 'img/aroma-main.webp', phones: ['img/aroma-phone-1.webp', 'img/aroma-phone-2.webp', 'img/aroma-phone-3.webp'],
    ru: { name: 'Aroma-Team', niche: 'Ароматизация помещений', about: 'Компания из Ташкента: подбирает ароматы и устанавливает аромадиффузоры для магазинов, отелей, ресторанов и офисов в пяти городах Узбекистана.' },
    uz: { name: 'Aroma-Team', niche: 'Xonalarni xushbo‘ylash', about: 'Toshkentdagi kompaniya: O‘zbekistonning beshta shahrida do‘konlar, mehmonxonalar, restoranlar va ofislar uchun xushbo‘y hidlar tanlaydi hamda aromadiffuzorlar o‘rnatadi.' },
    en: { name: 'Aroma-Team', niche: 'Ambient scenting', about: 'A Tashkent company that selects fragrances and installs scent diffusers for shops, hotels, restaurants and offices in five cities of Uzbekistan.' },
    done: {
      ru: [['Каталог диффузоров', 'Фильтр по площади и сортировка по цене'], ['Каталог ароматов', 'Фильтр по типу, ноты каждого аромата'], ['Заявки в Telegram', 'Форма сразу открывает чат с компанией'], ['Два языка: RU и UZ', 'Переключение одной кнопкой'], ['Цены и условия', 'Аппараты, обслуживание, скидка новым клиентам'], ['Версия для телефона', 'Удобно выбирать и заказывать с мобильного']],
      uz: [['Diffuzorlar katalogi', 'Maydon bo‘yicha filtr, narx bo‘yicha saralash'], ['Hidlar katalogi', 'Turi bo‘yicha filtr, har bir hidning notalari'], ['Arizalar Telegramda', 'Forma kompaniya bilan chatni darhol ochadi'], ['Ikki til: RU va UZ', 'Bir tugma bilan almashtirish'], ['Narxlar va shartlar', 'Qurilmalar, xizmat, yangi mijozlarga chegirma'], ['Telefon uchun versiya', 'Mobil qurilmadan tanlash va buyurtma berish qulay']],
      en: [['Diffuser catalog', 'Filter by room size, sort by price'], ['Fragrance catalog', 'Filter by type, notes for every scent'], ['Leads in Telegram', 'The form opens a chat with the company'], ['Two languages: RU and UZ', 'Switch with one button'], ['Prices and terms', 'Devices, service, new-client discount'], ['Mobile version', 'Easy to choose and order from a phone']]
    }
  },
  {
    id: 'alaska-nails', url: 'https://leadex.uz/alaskanails/',
    logo: { name: 'ALASKAnails', glow: '#9fb8d0' },
    cover: '', shot: 'img/alaska-main.webp', phones: [],
    ru: { name: 'ALASKAnails', niche: 'Мастер маникюра', about: 'Анастасия — мастер маникюра из Алмалыка, призёр международного чемпионата. На сайте живые работы, прайс и подбор цвета, формы и длины ногтей.' },
    uz: { name: 'ALASKAnails', niche: 'Manikyur ustasi', about: 'Anastasiya — olmaliqlik manikyur ustasi, xalqaro chempionat sovrindori. Saytda haqiqiy ishlar, narxlar hamda tirnoq rangi, shakli va uzunligini tanlash bor.' },
    en: { name: 'ALASKAnails', niche: 'Nail artist', about: 'Anastasia is a nail artist in Almalyk and an international championship prize winner. The site has real work, prices and a tool to try nail color, shape and length.' },
    done: {
      ru: [['Подбор маникюра', 'Цвет, форма и длина сразу видны на ногтях'], ['Живые работы', 'Настоящие фото мастера'], ['Прайс', 'Маникюр, наращивание, педикюр, дизайн'], ['Запись в Telegram', 'Сообщение с данными уже готово'], ['Три языка: RU, UZ, EN', 'Переключение одной кнопкой']],
      uz: [['Manikyur tanlash', 'Rang, shakl va uzunlik darhol tirnoqda ko‘rinadi'], ['Haqiqiy ishlar', 'Ustaning haqiqiy suratlari'], ['Narxlar', 'Manikyur, uzaytirish, pedikyur, dizayn'], ['Telegram orqali yozilish', 'Ma’lumotlar bilan xabar tayyor'], ['Uchta til: RU, UZ, EN', 'Bir tugma bilan almashtirish']],
      en: [['Nail try-on', 'Color, shape and length show on the nails right away'], ['Real work', 'The artist’s own photos'], ['Prices', 'Manicure, extensions, pedicure, design'], ['Booking in Telegram', 'The message is filled in for you'], ['Three languages: RU, UZ, EN', 'Switch with one button']]
    }
  }
];
