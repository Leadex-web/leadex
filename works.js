// Портфолио. Чтобы добавить работу — скопируйте один блок { ... } и поменяйте данные.
// Картинки положите в папку img/ и впишите путь, например 'img/dental-main.jpg'.
// Пустая строка '' = на сайте будет серая заглушка.
// Необязательные поля можно не писать: pack, days, task, before, results, review — тогда этот блок просто не показывается.
// langs — на каких языках сайт клиента (по умолчанию RU · UZ · EN).
window.WORKS = [
  {
    id: 'aroma-team', url: 'https://leadex-web.github.io/aroma-team/', langs: 'RU · UZ',
    cover: 'img/aroma-cover.jpg', shot: 'img/aroma-main.jpg', phones: ['img/aroma-phone-1.jpg', 'img/aroma-phone-2.jpg', 'img/aroma-phone-3.jpg'],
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
    id: 'lesya-haircolor', url: 'https://lesyacolor.me',
    cover: 'img/lesya-cover.jpg', shot: 'img/lesya-main.jpg', phones: ['img/lesya-phone-1.jpg', 'img/lesya-phone-2.jpg', 'img/lesya-phone-3.jpg'],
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
    cover: 'img/psshop-cover.jpg', shot: 'img/psshop-main.jpg', phones: ['img/psshop-phone-1.jpg', 'img/psshop-phone-2.jpg', 'img/psshop-phone-3.jpg'],
    ru: { name: 'PS SHOP', niche: 'Магазин игр для PlayStation', about: 'Магазин из Ташкента: 311 цифровых игр для PS4 и PS5, подписки PS Plus и аренда PS5. Подключают удалённо, дают гарантию и на связи 24/7.' },
    uz: { name: 'PS SHOP', niche: 'PlayStation o‘yinlari do‘koni', about: 'Toshkentdagi do‘kon: PS4 va PS5 uchun 311 ta raqamli o‘yin, PS Plus obunalari va PS5 ijarasi. Masofadan ulab beradi, kafolat beradi va 24/7 aloqada.' },
    en: { name: 'PS SHOP', niche: 'PlayStation game store', about: 'A Tashkent store with 311 digital games for PS4 and PS5, PS Plus subscriptions and PS5 rental. Remote setup, warranty and 24/7 support.' },
    done: {
      ru: [['Каталог на 311 игр', 'Фильтры: PS4/PS5, хиты, новинки, VR, русская озвучка'], ['Страница каждой игры', 'Обложка, версии и цены для PS4 и PS5'], ['Корзина и поиск', 'Найти игру и оформить заказ за минуту'], ['Подписки и аренда PS5', 'Отдельные разделы с ценами и условиями'], ['Чат-помощник', 'Отвечает на вопросы и помогает выбрать игру'], ['Два языка: RU и UZ', 'Переключение одной кнопкой']],
      uz: [['311 ta o‘yinli katalog', 'Filtrlar: PS4/PS5, xitlar, yangiliklar, VR, rus tilida ovoz'], ['Har bir o‘yin sahifasi', 'Muqova, PS4 va PS5 uchun versiyalar va narxlar'], ['Savat va qidiruv', 'O‘yinni topish va bir daqiqada buyurtma berish'], ['Obunalar va PS5 ijarasi', 'Narxlar va shartlar bilan alohida bo‘limlar'], ['Chat-yordamchi', 'Savollarga javob beradi va o‘yin tanlashga yordam beradi'], ['Ikki til: RU va UZ', 'Bir tugma bilan almashtirish']],
      en: [['Catalog of 311 games', 'Filters: PS4/PS5, hits, new, VR, Russian voice-over'], ['A page for every game', 'Cover, PS4 and PS5 editions and prices'], ['Cart and search', 'Find a game and order in a minute'], ['Subscriptions and PS5 rental', 'Separate sections with prices and terms'], ['Chat assistant', 'Answers questions and helps pick a game'], ['Two languages: RU and UZ', 'Switch with one button']]
    }
  },
  {
    id: 'salon-1', pack: 'Silver', days: '[X]', url: '',
    cover: '', shot: '', phones: ['', '', ''], avatar: '',
    ru: {
      name: '[Название проекта]', niche: 'Салон красоты',
      about: '[Одна фраза о клиенте: кто они и для кого работают]',
      task: '[С какой проблемой пришёл клиент — одним предложением]',
      before: '[2–3 предложения: что было до нас.]',
      results: [['[Цифра]', '[заявок за первый месяц]'], ['[Цифра]', '[посетителей на сайте]']],
      review: '[Отзыв клиента — его словами, 1–3 предложения]', person: '[Имя клиента]', role: '[Должность, салон]'
    },
    uz: {
      name: '[Loyiha nomi]', niche: 'Go‘zallik saloni',
      about: '[Mijoz haqida bir jumla]',
      task: '[Mijoz qanday muammo bilan keldi — bir jumlada]',
      before: '[2–3 jumla: bizgacha qanday edi.]',
      results: [['[Raqam]', '[birinchi oydagi arizalar]'], ['[Raqam]', '[saytga tashrif buyuruvchilar]']],
      review: '[Mijoz fikri — uning so‘zlari bilan]', person: '[Mijoz ismi]', role: '[Lavozimi, salon]'
    },
    en: {
      name: '[Project name]', niche: 'Beauty salon',
      about: '[One sentence about the client: who they are and who they serve]',
      task: '[What problem the client came with — in one sentence]',
      before: '[2–3 sentences: how things were before us.]',
      results: [['[Number]', '[leads in the first month]'], ['[Number]', '[site visitors]']],
      review: '[Client review — in their own words, 1–3 sentences]', person: '[Client name]', role: '[Position, salon]'
    },
    done: {
      ru: [['Сайт из 5 блоков', 'Услуги, мастера, цены, контакты'], ['Три языка: RU, UZ, EN', 'Переключение одной кнопкой'], ['Заявки в Telegram', 'Каждая запись приходит владельцу'], ['Карта и кнопки связи', 'Telegram и WhatsApp в один клик']],
      uz: [['5 blokli sayt', 'Xizmatlar, ustalar, narxlar, kontaktlar'], ['Uchta til: RU, UZ, EN', 'Bir tugma bilan almashtirish'], ['Arizalar Telegramga', 'Har bir yozuv egasiga keladi'], ['Xarita va aloqa tugmalari', 'Telegram va WhatsApp bir bosishda']],
      en: [['5-section site', 'Services, staff, prices, contacts'], ['Three languages: RU, UZ, EN', 'Switch with one button'], ['Leads in Telegram', 'Every booking goes to the owner'], ['Map and contact buttons', 'Telegram and WhatsApp in one click']]
    }
  },
  {
    id: 'dental-1', pack: 'Gold', days: '[X]', url: '',
    cover: '', shot: '', phones: ['', '', ''], avatar: '',
    ru: {
      name: '[Название клиники]', niche: 'Стоматология',
      about: '[Одна фраза о клиенте: кто они и для кого работают]',
      task: '[С какой проблемой пришёл клиент — одним предложением]',
      before: '[2–3 предложения: что было до нас. Например: записи только по телефону, нет сайта, клиенты не могут найти цены.]',
      results: [['[Цифра]', '[заявок за первый месяц]'], ['[Цифра]', '[посетителей на сайте]']],
      review: '[Отзыв клиента — его словами, 1–3 предложения]', person: '[Имя клиента]', role: '[Должность, клиника]'
    },
    uz: {
      name: '[Klinika nomi]', niche: 'Stomatologiya',
      about: '[Mijoz haqida bir jumla]',
      task: '[Mijoz qanday muammo bilan keldi — bir jumlada]',
      before: '[2–3 jumla: bizgacha qanday edi.]',
      results: [['[Raqam]', '[birinchi oydagi arizalar]'], ['[Raqam]', '[saytga tashrif buyuruvchilar]']],
      review: '[Mijoz fikri — uning so‘zlari bilan]', person: '[Mijoz ismi]', role: '[Lavozimi, klinika]'
    },
    en: {
      name: '[Clinic name]', niche: 'Dental clinic',
      about: '[One sentence about the client: who they are and who they serve]',
      task: '[What problem the client came with — in one sentence]',
      before: '[2–3 sentences: how things were before us.]',
      results: [['[Number]', '[leads in the first month]'], ['[Number]', '[site visitors]']],
      review: '[Client review — in their own words, 1–3 sentences]', person: '[Client name]', role: '[Position, clinic]'
    },
    done: {
      ru: [['Сайт до 10 страниц', 'Услуги, врачи, цены, контакты'], ['Три языка: RU, UZ, EN', 'Переключение одной кнопкой'], ['Каталог услуг', 'С фильтрами и кнопкой «Записаться»'], ['Заявки в Telegram', 'Каждая запись приходит владельцу'], ['Google Таблица', 'Все заявки сохраняются автоматически'], ['Google и Яндекс', 'Сайт находят в поиске']],
      uz: [['10 sahifagacha sayt', 'Xizmatlar, shifokorlar, narxlar, kontaktlar'], ['Uchta til: RU, UZ, EN', 'Bir tugma bilan almashtirish'], ['Xizmatlar katalogi', 'Filtrlar va «Yozilish» tugmasi bilan'], ['Arizalar Telegramga', 'Har bir yozuv egasiga keladi'], ['Google Jadval', 'Barcha arizalar avtomatik saqlanadi'], ['Google va Yandex', 'Saytni qidiruvda topishadi']],
      en: [['Site of up to 10 pages', 'Services, doctors, prices, contacts'], ['Three languages: RU, UZ, EN', 'Switch with one button'], ['Service catalog', 'With filters and a “Book” button'], ['Leads in Telegram', 'Every booking goes to the owner'], ['Google Sheets', 'All leads are saved automatically'], ['Google and Yandex', 'People find the site in search']]
    }
  },
  {
    id: 'edu-1', pack: 'Platinum', days: '[X]', url: '',
    cover: '', shot: '', phones: ['', '', ''], avatar: '',
    ru: {
      name: '[Название проекта]', niche: 'Учебный центр',
      about: '[Одна фраза о клиенте: кто они и для кого работают]',
      task: '[С какой проблемой пришёл клиент — одним предложением]',
      before: '[2–3 предложения: что было до нас.]',
      results: [['[Цифра]', '[заявок за первый месяц]'], ['[Цифра]', '[посетителей на сайте]']],
      review: '[Отзыв клиента — его словами, 1–3 предложения]', person: '[Имя клиента]', role: '[Должность, учебный центр]'
    },
    uz: {
      name: '[Loyiha nomi]', niche: 'O‘quv markazi',
      about: '[Mijoz haqida bir jumla]',
      task: '[Mijoz qanday muammo bilan keldi — bir jumlada]',
      before: '[2–3 jumla: bizgacha qanday edi.]',
      results: [['[Raqam]', '[birinchi oydagi arizalar]'], ['[Raqam]', '[saytga tashrif buyuruvchilar]']],
      review: '[Mijoz fikri — uning so‘zlari bilan]', person: '[Mijoz ismi]', role: '[Lavozimi, o‘quv markazi]'
    },
    en: {
      name: '[Project name]', niche: 'Learning center',
      about: '[One sentence about the client: who they are and who they serve]',
      task: '[What problem the client came with — in one sentence]',
      before: '[2–3 sentences: how things were before us.]',
      results: [['[Number]', '[leads in the first month]'], ['[Number]', '[site visitors]']],
      review: '[Client review — in their own words, 1–3 sentences]', person: '[Client name]', role: '[Position, learning center]'
    },
    done: {
      ru: [['Сайт до 10 страниц', 'Курсы, преподаватели, цены'], ['Telegram-бот', 'Записывает на курсы 24/7'], ['Рассылка', 'Новости курсов подписчикам бота'], ['Индивидуальный дизайн', 'Под фирменный стиль центра']],
      uz: [['10 sahifagacha sayt', 'Kurslar, o‘qituvchilar, narxlar'], ['Telegram-bot', 'Kurslarga 24/7 yozadi'], ['Xabar yuborish', 'Kurs yangiliklari bot obunachilariga'], ['Individual dizayn', 'Markazning firma uslubiga mos']],
      en: [['Site of up to 10 pages', 'Courses, teachers, prices'], ['Telegram bot', 'Enrolls students 24/7'], ['Broadcasts', 'Course news for bot subscribers'], ['Custom design', 'Matching the center’s brand style']]
    }
  },
  {
    id: 'shop-1', pack: 'Gold', days: '[X]', url: '',
    cover: '', shot: '', phones: ['', '', ''], avatar: '',
    ru: {
      name: '[Название проекта]', niche: 'Магазин одежды',
      about: '[Одна фраза о клиенте: кто они и для кого работают]',
      task: '[С какой проблемой пришёл клиент — одним предложением]',
      before: '[2–3 предложения: что было до нас.]',
      results: [['[Цифра]', '[заказов за первый месяц]'], ['[Цифра]', '[посетителей на сайте]']],
      review: '[Отзыв клиента — его словами, 1–3 предложения]', person: '[Имя клиента]', role: '[Должность, магазин]'
    },
    uz: {
      name: '[Loyiha nomi]', niche: 'Kiyim do‘koni',
      about: '[Mijoz haqida bir jumla]',
      task: '[Mijoz qanday muammo bilan keldi — bir jumlada]',
      before: '[2–3 jumla: bizgacha qanday edi.]',
      results: [['[Raqam]', '[birinchi oydagi buyurtmalar]'], ['[Raqam]', '[saytga tashrif buyuruvchilar]']],
      review: '[Mijoz fikri — uning so‘zlari bilan]', person: '[Mijoz ismi]', role: '[Lavozimi, do‘kon]'
    },
    en: {
      name: '[Project name]', niche: 'Clothing store',
      about: '[One sentence about the client: who they are and who they serve]',
      task: '[What problem the client came with — in one sentence]',
      before: '[2–3 sentences: how things were before us.]',
      results: [['[Number]', '[orders in the first month]'], ['[Number]', '[site visitors]']],
      review: '[Client review — in their own words, 1–3 sentences]', person: '[Client name]', role: '[Position, store]'
    },
    done: {
      ru: [['Каталог товаров', 'С фильтрами и кнопкой «Заказать»'], ['Три языка: RU, UZ, EN', 'Переключение одной кнопкой'], ['Заявки в Telegram', 'Каждый заказ приходит владельцу'], ['Google Таблица', 'Все заказы сохраняются автоматически']],
      uz: [['Mahsulotlar katalogi', 'Filtrlar va «Buyurtma» tugmasi bilan'], ['Uchta til: RU, UZ, EN', 'Bir tugma bilan almashtirish'], ['Arizalar Telegramga', 'Har bir buyurtma egasiga keladi'], ['Google Jadval', 'Barcha buyurtmalar avtomatik saqlanadi']],
      en: [['Product catalog', 'With filters and an “Order” button'], ['Three languages: RU, UZ, EN', 'Switch with one button'], ['Leads in Telegram', 'Every order goes to the owner'], ['Google Sheets', 'All orders are saved automatically']]
    }
  }
];
