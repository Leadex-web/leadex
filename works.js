// Портфолио. Чтобы добавить работу — скопируйте один блок { ... } и поменяйте данные.
// Картинки положите в папку img/ и впишите путь, например 'img/dental-main.jpg'.
// Пустая строка '' = на сайте будет серая заглушка.
window.WORKS = [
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
