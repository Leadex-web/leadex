// ===== ССЫЛКИ И ТЕЛЕФОН СТУДИИ — впишите свои вместо '#' =====
const TELEGRAM_URL = 'https://t.me/leadex_uz';   // канал студии
const INSTAGRAM_URL = 'https://www.instagram.com/leadex_uz/';
const MANAGER_URL = 'https://t.me/ceo_leadex';   // личка менеджера: сюда ведут все кнопки «Написать»
const WHATSAPP_URL = '#';   // например 'https://wa.me/998500672331'
const PHONE = '+998 50 067 23 31';
window.LEADEX = { telegram: TELEGRAM_URL, manager: MANAGER_URL, instagram: INSTAGRAM_URL, whatsapp: WHATSAPP_URL, phone: PHONE };

// Все тексты сайта на трёх языках (RU, UZ, EN). Чтобы поменять текст — правьте его здесь.
window.I18N = {
  ru: {
    nav_about: 'О нас', nav_works: 'Работы', nav_prices: 'Тарифы', nav_steps: 'Как работаем',
    discuss: 'Связаться с менеджером', call_title: 'Телефон менеджера', copy_btn: 'Скопировать', copied: 'Скопировано', menu: 'Меню',
    hero_eyebrow: 'Студия сайтов · Ташкент',
    hero_h1: 'Сайты, которые <span class="mark">приводят клиентов</span>',
    hero_lead: 'Делаем сайты для салонов, клиник, учебных центров, магазинов и кафе. На русском, узбекском и английском, с заявками прямо в ваш Telegram.',
    hero_btn1: 'Смотреть работы', hero_btn2: 'Узнать цену за 4 вопроса',
    f1b: '7–30 дней', f1s: 'от заявки до запуска',
    f2b: 'RU, UZ, EN', f2s: 'три языка в каждом сайте',
    f3b: 'Telegram', f3s: 'заявки приходят сразу вам',
    f4b: 'от 399 $', f4s: 'понятные пакеты без сюрпризов',
    marquee: ['Салоны красоты', 'Стоматологии', 'Учебные центры', 'Магазины', 'Кафе', 'Клиники', 'Telegram-боты', 'Каталоги'],
    manifesto: 'Мы не просто делаем сайты. Мы делаем так, чтобы ваш <em>телефон звонил</em>, а <em>Telegram</em> не замолкал. Каждый пиксель работает на одно — <em>новую заявку</em>.',
    works_title: 'Наши работы', works_hint: 'Нажмите на проект — откроется его история',
    prices_eyebrow: 'Тарифы', prices_title: 'Тарифы на 2027 год',
    prices_lead: 'В тарифе интеграции идут в подарок — дешевле, чем собирать по отдельности. Цены зафиксированы на 2027 год.',
    usd: (n) => `${n} $`,
    pay_full: 'Сразу 100%', pay_tip: 'Скидка 5% при полной оплате сразу', pay_split: 'Частями 50 / 50', pay_label: 'Способ оплаты',
    from: '', recommend: 'Максимум', choose: (n) => `Выбрать ${n}`,
    gifts_title: 'В подарок', save: (s) => `Экономия ${s} $`, edits: 'правок',
    note_full: (a) => `Со скидкой 5%: ${Math.round(a * 0.95)} $ одним платежом`,
    note_split: (h) => `${String(h).replace('.', ',')} $ до старта и ${String(h).replace('.', ',')} $ после сдачи`,
    prices_note: 'Цены в долларах · оплата в сумах по курсу ЦБ · цены зафиксированы на 2027 год',
    plans: [
      { name: 'Silver', type: 'Сайт-визитка / лендинг', amount: 399, old: 483, term: 'Срок 7 дней · 5 правок',
        who: 'Для салона, мастера, кафе, сферы услуг', lead: 'Что входит:',
        items: ['Одностраничный сайт, 5–7 блоков', 'Русский, узбекский и английский, удобно с телефона', 'Заявки в Telegram, кнопки Telegram / WhatsApp, карта'],
        gifts: ['Карточка компании на Google, Яндекс и 2GIS', 'Отзывы с карт на сайте', 'Лента Instagram на сайте'] },
      { name: 'Gold', type: 'Сайт компании с каталогом', amount: 749, old: 989, term: 'Срок 14 дней · 10 правок',
        who: 'Для клиники, стройки, автосервиса, магазина', lead: 'Всё из Silver, плюс:',
        items: ['До 10 страниц, каталог с фильтрами и кнопкой «Заказать»', 'Сайт в поиске Google и Яндекс'],
        gifts: ['Онлайн-оплата: Click, Payme или Uzum', 'CRM: amoCRM или Bitrix24', 'SMS-уведомления клиентам', 'Калькулятор стоимости', 'Карты, отзывы с карт, лента Instagram'] },
      { name: 'Platinum', type: 'Интернет-магазин / премиум', amount: 1299, old: 1795, term: 'Срок 30 дней · правки без ограничений месяц после сдачи',
        who: 'Для магазинов, сетей, бизнеса с потоком заказов', lead: 'Всё из Gold, плюс:',
        items: ['Индивидуальный дизайн, до 15 страниц'],
        gifts: ['Корзина и оформление заказа', '3 системы оплаты: Click, Payme, Uzum', 'Личный кабинет покупателя', 'Telegram-бот (мини-приложение): заявки 24/7, каталог, рассылки', 'CRM, SMS, карты, отзывы, Instagram'] },
      { name: 'VIP', type: 'Всё, что нужно бизнесу', amount: 3199, hot: true, badge: 'гарантия заявок', term: 'Срок 30 дней · правки без ограничений 3 месяца',
        who: 'Для тех, кто хочет максимум и под ключ', lead: 'Всё из Platinum, плюс:',
        items: ['Любые интеграции по максимуму: все CRM, оплаты, Telegram-бот, ИИ-консультант, 1С / МойСклад'],
        gifts: ['ИИ-агент для Instagram: сам делает ролики и посты, ведёт аккаунт, отвечает клиентам в директе и передаёт заявки в CRM — 3 месяца бесплатно', 'Гарантия: нет заявок за первый месяц — бесплатно доработаем первый экран и тексты'] }
    ],
    free_all: 'Во всех тарифах бесплатно: онлайн-чат на сайте, заявки в Google Таблицу, счётчик посещений, третий язык (английский).',
    parts: 'Сайт можно собрать по частям — не обязательно брать тариф. Но в тарифе выходит дешевле.',
    extras_title: 'Интеграции и доп. услуги', extras_sub: 'Можно добавить к любому тарифу или собрать сайт под себя',
    extras_note: 'Часть интеграций уже включена в тарифы — отдельно покупать не нужно.', inc: (p) => `входит в ${p}`,
    extras: [
      { g: 'Продажи и деньги', items: [
        ['Онлайн-оплата: первая система', '79 $', 'Click, Payme или Uzum — карты Uzcard и Humo', 'Gold, Platinum, VIP'],
        ['Каждая следующая система оплаты', '19 $', '', 'Platinum (ещё 2 системы), VIP'],
        ['Корзина интернет-магазина', '29 $', '', 'Platinum, VIP'],
        ['CRM: amoCRM или Bitrix24', '89 $', 'Заявки с сайта сразу в CRM', 'Gold, Platinum, VIP'],
        ['1С / МойСклад', 'от 199 $', 'Товары, цены и остатки обновляются сами', 'VIP'],
        ['Личный кабинет покупателя', '139 $', '', 'Platinum, VIP'],
        ['Калькулятор стоимости', 'от 49 $', 'Простой — до 5 параметров', 'Gold, Platinum, VIP'] ] },
      { g: 'Клиенты и доверие', items: [
        ['Telegram-бот (мини-приложение)', '299 $', 'Заявки 24/7, частые вопросы, каталог, рассылки', 'Platinum, VIP'],
        ['ИИ-консультант на сайте', '399 $', 'Отвечает клиентам как менеджер; оплата ИИ — отдельно', 'VIP'],
        ['SMS-уведомления (Eskiz.uz)', '39 $', 'Сами SMS оплачиваются отдельно', 'Gold, Platinum, VIP'],
        ['Карточка компании на картах', '49 $', 'Google, Яндекс и 2GIS — все три', 'Silver, Gold, Platinum, VIP'],
        ['Отзывы с Google и Яндекс на сайте', '29 $', '', 'Silver, Gold, Platinum, VIP'],
        ['Лента Instagram на сайте', '6 $', '', 'Silver, Gold, Platinum, VIP'] ] }
    ],
    bonus_title: 'Бонусы от Leadex — бесплатно', bonus_sub: 'Идут бесплатно к любому тарифу и к сайту, собранному по частям.',
    bonus: ['Онлайн-чат на сайте — отвечаете из Telegram', 'Заявки в Google Таблицу', 'Третий язык — английский', 'Помощь с выбором домена и его настройка', 'Видео-инструкция: как самому менять тексты, цены и фото', 'QR-код на сайт — для визиток, витрины, меню', 'Гарантия 1 год: сломалось по нашей вине — исправим бесплатно', 'Первый месяц аналитики с презентацией — бесплатно'],
    monthly_title: 'Ежемесячные услуги',
    monthly: [
      ['Поддержка сайта', '40 $/мес', 'Мелкие правки, обновления, контроль работы'],
      ['Аналитика с презентацией', '39 $/мес', 'Раз в месяц: сколько людей, откуда, сколько заявок и что улучшить'],
      ['ИИ-агент для Instagram', '149 $/мес', 'После 3 бесплатных месяцев в VIP'],
      ['Годовая подписка', '799 $/год', 'Поддержка + аналитика на 12 месяцев вместо 948 $', true]
    ],
    perks: [['Скидка 5%', 'при оплате 100% сразу'], ['Приведи друга', '10% от его заказа или месяц поддержки бесплатно'], ['Апгрейд', 'перешли на тариф выше в течение 3 месяцев — доплачиваете только разницу']],
    table_show: 'Сравнить все тарифы', table_hide: 'Скрыть сравнение', table_what: 'Что входит',
    cmp: [
      { g: 'Основное', rows: [
        ['Срок', '7 дней', '14 дней', '30 дней', '30 дней'],
        ['Страниц', '1', 'до 10', 'до 15', 'до 15'],
        ['Три языка: RU, UZ, EN', '✓', '✓', '✓', '✓'],
        ['Заявки в Telegram', '✓', '✓', '✓', '✓'],
        ['Каталог с фильтрами', '—', '✓', '✓', '✓'],
        ['Поиск Google и Яндекс', '—', '✓', '✓', '✓'],
        ['Индивидуальный дизайн', '—', '—', '✓', '✓'] ] },
      { g: 'Интеграции', rows: [
        ['Карты, отзывы, Instagram', '✓', '✓', '✓', '✓'],
        ['Онлайн-оплата', '—', '1 система', '3 системы', '✓'],
        ['CRM, SMS, калькулятор', '—', '✓', '✓', '✓'],
        ['Корзина и личный кабинет', '—', '—', '✓', '✓'],
        ['Telegram-бот 24/7', '—', '—', '✓', '✓'],
        ['ИИ-консультант, 1С / МойСклад', '—', '—', '—', '✓'],
        ['ИИ-агент для Instagram', '—', '—', '—', '3 месяца'] ] },
      { g: 'Поддержка', rows: [
        ['Правки', '5', '10', '∞ 1 месяц', '∞ 3 месяца'],
        ['Гарантия 1 год', '✓', '✓', '✓', '✓'],
        ['Гарантия заявок', '—', '—', '—', '✓'] ] }
    ],
    faq_title: 'Условия работы',
    faq: [
      ['Как проходит оплата?', '100% до начала работы — со скидкой 5%. Или 50% до начала и 50% после сдачи. Цены в долларах, оплата в сумах по курсу ЦБ на день оплаты.'],
      ['Входят ли домен и хостинг?', 'Нет, они оплачиваются отдельно. Домен вы покупаете сами и остаётесь его владельцем. Мы подскажем, где лучше купить, и бесплатно всё настроим.'],
      ['С какого дня считается срок?', 'Со дня оплаты, заполненного технического задания и получения всех материалов: тексты, фото, логотип. Если материалы задерживаются, срок сдвигается.'],
      ['Что считается правкой?', 'Мелкая правка — текст, фото, цена, цвет кнопки — входит в число правок тарифа. Крупная — новый блок, новая функция, другой дизайн — оплачивается отдельно по договорённости.'],
      ['Что оплачивается отдельно?', 'Сторонние сервисы клиент оплачивает напрямую: SMS (Eskiz), подписка на ИИ, лицензии CRM и 1С, комиссии платёжных систем. Договор с Click, Payme или Uzum заключает владелец бизнеса — мы помогаем с подключением. ИИ-консультант и 1С / МойСклад не входят в Silver, Gold и Platinum — их можно докупить. В VIP входит всё.'],
      ['Есть ли гарантия?', 'Гарантия 1 год на все тарифы: если что-то перестало работать по нашей вине — исправим бесплатно. В VIP дополнительно: нет заявок за первый месяц — бесплатно доработаем первый экран и тексты.'],
      ['Цены могут вырасти?', 'Цены действуют весь 2027 год для договоров, заключённых по этому прайсу.'],
      ['Не знаю, какой тариф выбрать', 'Начните с Silver или Gold — перейти на тариф выше можно в течение 3 месяцев, доплатив только разницу. Или расскажите о бизнесе — подберём тариф и посчитаем сайт бесплатно.']
    ],
    steps_title: 'Как мы работаем',
    steps: [
      ['Заявка', 'Коротко рассказываете о бизнесе'],
      ['ТЗ', 'Вместе заполняем анкету: что нужно на сайте'],
      ['Оплата', '100% или 50 / 50'],
      ['Сайт', 'Делаем в срок тарифа и показываем'],
      ['Правки', 'Дорабатываем по вашим замечаниям'],
      ['Запуск', 'Сайт работает, заявки идут в Telegram']
    ],
    cta_title: 'Ответьте на 4 вопроса — узнайте цену вашего сайта',
    cta_sub: 'Ответ придёт в Telegram в течение дня',
    cta_btn: 'Начать квиз',
    phone: '[Телефон]', copy: '© 2026 Leadex, Ташкент',
    // Квиз
    q_step: (n) => `Шаг ${n} из 4`, q_time: '~1 минута', q_done_label: 'Готово',
    quiz: [
      { q: 'Какой у вас бизнес?', o: ['Салон красоты', 'Стоматология', 'Учебный центр', 'Магазин', 'Кафе', 'Другое'] },
      { q: 'Что вам нужно?', o: ['Простой сайт', 'Сайт с каталогом', 'Сайт + Telegram-бот', 'Пока не знаю'] },
      { q: 'Когда нужен сайт?', o: ['Как можно скорее', 'В течение месяца', 'Пока присматриваюсь'] }
    ],
    q_pack: (p) => `Вам подходит пакет ${p}`,
    q_price: (p) => `Цена от ${p}. Оставьте контакт — пришлём точный расчёт в Telegram.`,
    q_name: 'Ваше имя', q_name_ph: 'Например, Азиз',
    q_contact: 'Телефон или Telegram', q_contact_ph: '+998 __ ___ __ __',
    q_send: 'Получить расчёт', q_sending: 'Отправляем…',
    q_back: '← Назад', q_close: 'Закрыть',
    q_need: 'Напишите имя и телефон или Telegram',
    q_wait: 'Заявка уже отправлена. Подождите минуту и попробуйте снова.',
    q_fail: 'Не получилось отправить заявку. Позвоните нам — поможем сразу.',
    q_thanks: 'Спасибо!', q_thanks_sub: 'Напишем вам в Telegram в течение дня.',
    // Страница работы
    c_back: '← Назад', c_all: '← Все проекты', c_niche: 'Ниша', c_pack: 'Пакет', c_term: 'Срок', c_langs: 'Языки',
    c_open: 'Открыть сайт ↗',
    c_task: '01 · Задача', c_did: '02 · Что сделали', c_phone: '03 · Так сайт выглядит в телефоне', c_result: '04 · Результат',
    c_next: 'Следующая работа', c_cta: 'Хотите такой же сайт?', c_cta_sub: 'Ответьте на 4 вопроса — пришлём цену в Telegram',
    c_days: 'дней', c_from_brief: 'от брифа до запуска',
    c_shot: '[Главный экран сайта — скриншот с компьютера]', c_screen: (n) => `[Экран ${n}]`,
    c_open_cursor: 'Открыть', c_title: 'работа',
    shot: '[Скриншот сайта]'
  },

  uz: {
    nav_about: 'Biz haqimizda', nav_works: 'Ishlar', nav_prices: 'Tariflar', nav_steps: 'Qanday ishlaymiz',
    discuss: 'Menejer bilan bog‘lanish', call_title: 'Menejer telefoni', copy_btn: 'Nusxa olish', copied: 'Nusxa olindi', menu: 'Menyu',
    hero_eyebrow: 'Saytlar studiyasi · Toshkent',
    hero_h1: '<span class="mark">Mijoz olib keladigan</span> saytlar',
    hero_lead: 'Salonlar, klinikalar, o‘quv markazlari, do‘konlar va kafelar uchun saytlar qilamiz. Rus, o‘zbek va ingliz tillarida, arizalar to‘g‘ridan-to‘g‘ri Telegramingizga keladi.',
    hero_btn1: 'Ishlarni ko‘rish', hero_btn2: '4 savolda narxni bilish',
    f1b: '7–30 kun', f1s: 'arizadan ishga tushirishgacha',
    f2b: 'RU, UZ, EN', f2s: 'har bir saytda uchta til',
    f3b: 'Telegram', f3s: 'arizalar darhol sizga keladi',
    f4b: '399 $ dan', f4s: 'kutilmagan to‘lovlarsiz aniq paketlar',
    marquee: ['Go‘zallik salonlari', 'Stomatologiyalar', 'O‘quv markazlari', 'Do‘konlar', 'Kafelar', 'Klinikalar', 'Telegram-botlar', 'Kataloglar'],
    manifesto: 'Biz shunchaki sayt qilmaymiz. Biz <em>telefoningiz jiringlashi</em> va <em>Telegram</em> tinmasligi uchun ishlaymiz. Har bir piksel bitta maqsadga xizmat qiladi — <em>yangi ariza</em>.',
    works_title: 'Bizning ishlarimiz', works_hint: 'Loyihani bosing — uning tarixi ochiladi',
    prices_eyebrow: 'Tariflar', prices_title: '2027 yil uchun tariflar',
    prices_lead: 'Tarifda integratsiyalar sovg‘a — alohida yig‘ishdan arzonroq. Narxlar 2027 yilga qotirilgan.',
    usd: (n) => `${n} $`,
    pay_full: 'Birdaniga 100%', pay_tip: 'Birdaniga to‘liq to‘lansa, 5% chegirma', pay_split: 'Bo‘lib 50 / 50', pay_label: 'To‘lov usuli',
    from: '', recommend: 'Maksimum', choose: (n) => `${n} tarifini tanlash`,
    gifts_title: 'Sovg‘a', save: (s) => `${s} $ tejaysiz`, edits: 'tuzatish',
    note_full: (a) => `5% chegirma bilan: bir to‘lovda ${Math.round(a * 0.95)} $`,
    note_split: (h) => `${String(h).replace('.', ',')} $ boshlashdan oldin va ${String(h).replace('.', ',')} $ topshirgandan keyin`,
    prices_note: 'Narxlar dollarda · to‘lov so‘mda, MB kursi bo‘yicha · narxlar 2027 yilga qotirilgan',
    plans: [
      { name: 'Silver', type: 'Sayt-vizitka / lending', amount: 399, old: 483, term: 'Muddat 7 kun · 5 ta tuzatish',
        who: 'Salon, usta, kafe, xizmat ko‘rsatish uchun', lead: 'Nimalar kiradi:',
        items: ['Bir sahifali sayt, 5–7 blok', 'Rus, o‘zbek va ingliz tillari, telefonda qulay', 'Arizalar Telegramga, Telegram / WhatsApp tugmalari, xarita'],
        gifts: ['Google, Yandex va 2GIS’da kompaniya kartochkasi', 'Xaritalardagi sharhlar saytda', 'Saytda Instagram lentasi'] },
      { name: 'Gold', type: 'Katalogli kompaniya sayti', amount: 749, old: 989, term: 'Muddat 14 kun · 10 ta tuzatish',
        who: 'Klinika, qurilish, avtoservis, do‘kon uchun', lead: 'Silverdagi hammasi, qo‘shimcha:',
        items: ['10 sahifagacha, filtrli va «Buyurtma» tugmali katalog', 'Sayt Google va Yandex qidiruvida'],
        gifts: ['Onlayn to‘lov: Click, Payme yoki Uzum', 'CRM: amoCRM yoki Bitrix24', 'Mijozlarga SMS-xabarnomalar', 'Narx kalkulyatori', 'Xaritalar, sharhlar, Instagram lentasi'] },
      { name: 'Platinum', type: 'Internet-do‘kon / premium', amount: 1299, old: 1795, term: 'Muddat 30 kun · topshirgandan keyin bir oy cheksiz tuzatish',
        who: 'Do‘konlar, tarmoqlar, buyurtmalar oqimi ko‘p biznes uchun', lead: 'Golddagi hammasi, qo‘shimcha:',
        items: ['Individual dizayn, 15 sahifagacha'],
        gifts: ['Savat va buyurtma rasmiylashtirish', '3 ta to‘lov tizimi: Click, Payme, Uzum', 'Xaridor shaxsiy kabineti', 'Telegram-bot (mini-ilova): arizalar 24/7, katalog, xabar yuborish', 'CRM, SMS, xaritalar, sharhlar, Instagram'] },
      { name: 'VIP', type: 'Biznesga kerak bo‘lgan hammasi', amount: 3199, hot: true, badge: 'arizalar kafolati', term: 'Muddat 30 kun · 3 oy cheksiz tuzatish',
        who: 'Maksimumni va tayyor holda xohlaganlar uchun', lead: 'Platinumdagi hammasi, qo‘shimcha:',
        items: ['Har qanday integratsiyalar maksimal: barcha CRM, to‘lovlar, Telegram-bot, AI-maslahatchi, 1C / MoySklad'],
        gifts: ['Instagram uchun AI-agent: o‘zi rolik va post tayyorlaydi, akkauntni yuritadi, direktda mijozlarga javob beradi va arizalarni CRMga uzatadi — 3 oy bepul', 'Kafolat: birinchi oyda ariza bo‘lmasa — birinchi ekran va matnlarni bepul qayta ishlaymiz'] }
    ],
    free_all: 'Barcha tariflarda bepul: saytda onlayn-chat, arizalar Google Jadvalga, tashriflar hisoblagichi, uchinchi til (ingliz).',
    parts: 'Saytni qismlab yig‘ish ham mumkin — tarif olish shart emas. Lekin tarif bilan arzonroq tushadi.',
    extras_title: 'Integratsiyalar va qo‘shimcha xizmatlar', extras_sub: 'Istalgan tarifga qo‘shish yoki saytni o‘zingizga moslab yig‘ish mumkin',
    extras_note: 'Integratsiyalarning bir qismi tariflarga allaqachon kiritilgan — alohida sotib olish shart emas.', inc: (p) => `${p} tarifiga kiradi`,
    extras: [
      { g: 'Savdo va pul', items: [
        ['Onlayn to‘lov: birinchi tizim', '79 $', 'Click, Payme yoki Uzum — Uzcard va Humo kartalari', 'Gold, Platinum, VIP'],
        ['Har bir keyingi to‘lov tizimi', '19 $', '', 'Platinum (yana 2 tizim), VIP'],
        ['Internet-do‘kon savati', '29 $', '', 'Platinum, VIP'],
        ['CRM: amoCRM yoki Bitrix24', '89 $', 'Saytdan arizalar darhol CRMga', 'Gold, Platinum, VIP'],
        ['1C / MoySklad', '199 $ dan', 'Tovarlar, narxlar va qoldiqlar o‘zi yangilanadi', 'VIP'],
        ['Xaridor shaxsiy kabineti', '139 $', '', 'Platinum, VIP'],
        ['Narx kalkulyatori', '49 $ dan', 'Oddiy — 5 tagacha parametr', 'Gold, Platinum, VIP'] ] },
      { g: 'Mijozlar va ishonch', items: [
        ['Telegram-bot (mini-ilova)', '299 $', 'Arizalar 24/7, ko‘p so‘raladigan savollar, katalog, xabar yuborish', 'Platinum, VIP'],
        ['Saytda AI-maslahatchi', '399 $', 'Mijozlarga menejer kabi javob beradi; AI to‘lovi alohida', 'VIP'],
        ['SMS-xabarnomalar (Eskiz.uz)', '39 $', 'SMSlarning o‘zi alohida to‘lanadi', 'Gold, Platinum, VIP'],
        ['Xaritalarda kompaniya kartochkasi', '49 $', 'Google, Yandex va 2GIS — uchalasi', 'Silver, Gold, Platinum, VIP'],
        ['Google va Yandex sharhlari saytda', '29 $', '', 'Silver, Gold, Platinum, VIP'],
        ['Saytda Instagram lentasi', '6 $', '', 'Silver, Gold, Platinum, VIP'] ] }
    ],
    bonus_title: 'Leadex bonuslari — bepul', bonus_sub: 'Istalgan tarifga ham, qismlab yig‘ilgan saytga ham bepul beriladi.',
    bonus: ['Saytda onlayn-chat — Telegramdan javob berasiz', 'Arizalar Google Jadvalga', 'Uchinchi til — ingliz tili', 'Domen tanlashda yordam va uni sozlash', 'Video-qo‘llanma: matn, narx va rasmlarni o‘zingiz qanday o‘zgartirasiz', 'Sayt uchun QR-kod — vizitka, vitrina, menyu uchun', '1 yillik kafolat: bizning aybimiz bilan buzilsa — bepul tuzatamiz', 'Taqdimotli analitikaning birinchi oyi — bepul'],
    monthly_title: 'Oylik xizmatlar',
    monthly: [
      ['Saytni qo‘llab-quvvatlash', '40 $/oy', 'Kichik tuzatishlar, yangilanishlar, ishlashini nazorat qilish'],
      ['Taqdimotli analitika', '39 $/oy', 'Oyiga bir marta: qancha odam, qayerdan, qancha ariza va nimani yaxshilash kerak'],
      ['Instagram uchun AI-agent', '149 $/oy', 'VIPdagi 3 bepul oydan keyin'],
      ['Yillik obuna', '799 $/yil', '12 oylik qo‘llab-quvvatlash + analitika, 948 $ o‘rniga', true]
    ],
    perks: [['5% chegirma', '100% birdaniga to‘laganda'], ['Do‘stingizni olib keling', 'uning buyurtmasidan 10% yoki bir oy bepul qo‘llab-quvvatlash'], ['Apgreyd', '3 oy ichida yuqoriroq tarifga o‘ting — faqat farqini to‘laysiz']],
    table_show: 'Barcha tariflarni solishtirish', table_hide: 'Solishtirishni yopish', table_what: 'Nimalar kiradi',
    cmp: [
      { g: 'Asosiy', rows: [
        ['Muddat', '7 kun', '14 kun', '30 kun', '30 kun'],
        ['Sahifalar', '1', '10 tagacha', '15 tagacha', '15 tagacha'],
        ['Uchta til: RU, UZ, EN', '✓', '✓', '✓', '✓'],
        ['Arizalar Telegramga', '✓', '✓', '✓', '✓'],
        ['Filtrli katalog', '—', '✓', '✓', '✓'],
        ['Google va Yandex qidiruvi', '—', '✓', '✓', '✓'],
        ['Individual dizayn', '—', '—', '✓', '✓'] ] },
      { g: 'Integratsiyalar', rows: [
        ['Xaritalar, sharhlar, Instagram', '✓', '✓', '✓', '✓'],
        ['Onlayn to‘lov', '—', '1 tizim', '3 tizim', '✓'],
        ['CRM, SMS, kalkulyator', '—', '✓', '✓', '✓'],
        ['Savat va shaxsiy kabinet', '—', '—', '✓', '✓'],
        ['Telegram-bot 24/7', '—', '—', '✓', '✓'],
        ['AI-maslahatchi, 1C / MoySklad', '—', '—', '—', '✓'],
        ['Instagram uchun AI-agent', '—', '—', '—', '3 oy'] ] },
      { g: 'Qo‘llab-quvvatlash', rows: [
        ['Tuzatishlar', '5', '10', '∞ 1 oy', '∞ 3 oy'],
        ['1 yillik kafolat', '✓', '✓', '✓', '✓'],
        ['Arizalar kafolati', '—', '—', '—', '✓'] ] }
    ],
    faq_title: 'Ish shartlari',
    faq: [
      ['To‘lov qanday amalga oshiriladi?', 'Ish boshlanishidan oldin 100% — 5% chegirma bilan. Yoki 50% boshlashdan oldin va 50% topshirgandan keyin. Narxlar dollarda, to‘lov to‘lov kunidagi MB kursi bo‘yicha so‘mda.'],
      ['Domen va hosting kiradimi?', 'Yo‘q, ular alohida to‘lanadi. Domenni o‘zingiz sotib olasiz va uning egasi bo‘lib qolasiz. Qayerdan olish yaxshiroq ekanini aytamiz va hammasini bepul sozlaymiz.'],
      ['Muddat qaysi kundan hisoblanadi?', 'To‘lov, to‘ldirilgan texnik topshiriq va barcha materiallar (matnlar, rasmlar, logotip) olingan kundan. Materiallar kechiksa, muddat suriladi.'],
      ['Tuzatish deb nima hisoblanadi?', 'Kichik tuzatish — matn, rasm, narx, tugma rangi — tarifdagi tuzatishlar soniga kiradi. Katta o‘zgarish — yangi blok, yangi funksiya, boshqa dizayn — kelishuv bo‘yicha alohida to‘lanadi.'],
      ['Nimalar alohida to‘lanadi?', 'Uchinchi tomon xizmatlarini mijoz to‘g‘ridan-to‘g‘ri to‘laydi: SMS (Eskiz), AI obunasi, CRM va 1C litsenziyalari, to‘lov tizimlari komissiyalari. Click, Payme yoki Uzum bilan shartnomani biznes egasi tuzadi — ulashda yordam beramiz. AI-maslahatchi va 1C / MoySklad Silver, Gold va Platinumga kirmaydi — ularni qo‘shimcha sotib olish mumkin. VIPga hammasi kiradi.'],
      ['Kafolat bormi?', 'Barcha tariflarga 1 yillik kafolat: bizning aybimiz bilan biror narsa ishlamay qolsa — bepul tuzatamiz. VIPda qo‘shimcha: birinchi oyda ariza bo‘lmasa — birinchi ekran va matnlarni bepul qayta ishlaymiz.'],
      ['Narxlar oshishi mumkinmi?', 'Narxlar ushbu prays bo‘yicha tuzilgan shartnomalar uchun butun 2027 yil davomida amal qiladi. Yaqin orada narxlar oshishi mumkin — shartlarni hozir qotirib qo‘ying.'],
      ['Qaysi tarifni tanlashni bilmayman', 'Silver yoki Gold’dan boshlang — 3 oy ichida faqat farqini to‘lab yuqoriroq tarifga o‘tish mumkin. Yoki biznesingiz haqida aytib bering — tarifni tanlab, saytni bepul hisoblab beramiz.']
    ],
    steps_title: 'Qanday ishlaymiz',
    steps: [
      ['Ariza', 'Biznesingiz haqida qisqacha aytib berasiz'],
      ['Texnik topshiriq', 'Birgalikda anketa to‘ldiramiz: saytda nima kerak'],
      ['To‘lov', '100% yoki 50 / 50'],
      ['Sayt', 'Tarif muddatida qilamiz va ko‘rsatamiz'],
      ['Tuzatishlar', 'Izohlaringiz bo‘yicha qayta ishlaymiz'],
      ['Ishga tushirish', 'Sayt ishlaydi, arizalar Telegramga keladi']
    ],
    cta_title: '4 savolga javob bering — saytingiz narxini biling',
    cta_sub: 'Javob bir kun ichida Telegramga keladi',
    cta_btn: 'Kvizni boshlash',
    phone: '[Telefon]', copy: '© 2026 Leadex, Toshkent',
    q_step: (n) => `${n}-qadam, jami 4`, q_time: '~1 daqiqa', q_done_label: 'Tayyor',
    quiz: [
      { q: 'Biznesingiz qanday?', o: ['Go‘zallik saloni', 'Stomatologiya', 'O‘quv markazi', 'Do‘kon', 'Kafe', 'Boshqa'] },
      { q: 'Sizga nima kerak?', o: ['Oddiy sayt', 'Katalogli sayt', 'Sayt + Telegram-bot', 'Hali bilmayman'] },
      { q: 'Sayt qachon kerak?', o: ['Imkon qadar tez', 'Bir oy ichida', 'Hozircha qarab turibman'] }
    ],
    q_pack: (p) => `Sizga ${p} paketi mos`,
    q_price: (p) => `Narxi ${p} dan. Kontaktingizni qoldiring — aniq hisobni Telegramga yuboramiz.`,
    q_name: 'Ismingiz', q_name_ph: 'Masalan, Aziz',
    q_contact: 'Telefon yoki Telegram', q_contact_ph: '+998 __ ___ __ __',
    q_send: 'Hisobni olish', q_sending: 'Yuborilmoqda…',
    q_back: '← Orqaga', q_close: 'Yopish',
    q_need: 'Ism va telefon yoki Telegramni yozing',
    q_wait: 'Ariza allaqachon yuborildi. Bir daqiqa kutib, qayta urinib ko‘ring.',
    q_fail: 'Arizani yuborib bo‘lmadi. Bizga qo‘ng‘iroq qiling — darhol yordam beramiz.',
    q_thanks: 'Rahmat!', q_thanks_sub: 'Bir kun ichida sizga Telegramda yozamiz.',
    c_back: '← Orqaga', c_all: '← Barcha loyihalar', c_niche: 'Soha', c_pack: 'Paket', c_term: 'Muddat', c_langs: 'Tillar',
    c_open: 'Saytni ochish ↗',
    c_task: '01 · Vazifa', c_did: '02 · Nima qildik', c_phone: '03 · Sayt telefonda shunday ko‘rinadi', c_result: '04 · Natija',
    c_next: 'Keyingi ish', c_cta: 'Shunday sayt xohlaysizmi?', c_cta_sub: '4 savolga javob bering — narxni Telegramga yuboramiz',
    c_days: 'kun', c_from_brief: 'brifdan ishga tushirishgacha',
    c_shot: '[Saytning bosh ekrani — kompyuterdan skrinshot]', c_screen: (n) => `[${n}-ekran]`,
    c_open_cursor: 'Ochish', c_title: 'ish',
    shot: '[Sayt skrinshoti]'
  },

  en: {
    nav_about: 'About', nav_works: 'Work', nav_prices: 'Pricing', nav_steps: 'How we work',
    discuss: 'Contact a manager', call_title: 'Manager’s phone', copy_btn: 'Copy', copied: 'Copied', menu: 'Menu',
    marquee: ['Beauty salons', 'Dental clinics', 'Learning centers', 'Shops', 'Cafés', 'Clinics', 'Telegram bots', 'Catalogs'],
    works_title: 'Our work', works_hint: 'Tap a project to see its story',
    prices_eyebrow: 'Pricing', prices_title: 'Pricing for 2027',
    prices_lead: 'Every plan comes with integrations as a gift — cheaper than buying them one by one. Prices are locked in for 2027.',
    usd: (n) => `$${n}`,
    pay_full: 'Pay 100% upfront', pay_tip: '5% off when you pay in full upfront', pay_split: 'Split 50 / 50', pay_label: 'Payment option',
    from: '', recommend: 'All in', choose: (n) => `Choose ${n}`,
    gifts_title: 'Included as a gift', save: (s) => `Save $${s}`, edits: 'revisions',
    note_full: (a) => `With 5% off: $${Math.round(a * 0.95)} in one payment`,
    note_split: (h) => `$${h} before we start and $${h} on delivery`,
    prices_note: 'Prices in US dollars · paid in UZS at the Central Bank rate · prices locked in for 2027',
    plans: [
      { name: 'Silver', type: 'Business card site / landing page', amount: 399, old: 483, term: '7 days · 5 revisions',
        who: 'For salons, freelancers, cafés and service businesses', lead: 'What you get:',
        items: ['One-page site, 5–7 sections', 'Russian, Uzbek and English, mobile-friendly', 'Leads in Telegram, Telegram / WhatsApp buttons, map'],
        gifts: ['Company profile on Google, Yandex and 2GIS', 'Map reviews on your site', 'Instagram feed on your site'] },
      { name: 'Gold', type: 'Company site with a catalog', amount: 749, old: 989, term: '14 days · 10 revisions',
        who: 'For clinics, construction, car services and shops', lead: 'Everything in Silver, plus:',
        items: ['Up to 10 pages, catalog with filters and an “Order” button', 'Your site in Google and Yandex search'],
        gifts: ['Online payments: Click, Payme or Uzum', 'CRM: amoCRM or Bitrix24', 'SMS notifications for customers', 'Price calculator', 'Maps, map reviews, Instagram feed'] },
      { name: 'Platinum', type: 'Online store / premium', amount: 1299, old: 1795, term: '30 days · unlimited revisions for a month after delivery',
        who: 'For shops, chains and businesses with a flow of orders', lead: 'Everything in Gold, plus:',
        items: ['Custom design, up to 15 pages'],
        gifts: ['Cart and checkout', '3 payment systems: Click, Payme, Uzum', 'Customer account', 'Telegram bot (mini app): leads 24/7, catalog, broadcasts', 'CRM, SMS, maps, reviews, Instagram'] },
      { name: 'VIP', type: 'Everything your business needs', amount: 3199, hot: true, badge: 'leads guaranteed', term: '30 days · unlimited revisions for 3 months',
        who: 'For those who want the maximum, turnkey', lead: 'Everything in Platinum, plus:',
        items: ['Every integration, maxed out: all CRMs, payments, Telegram bot, AI consultant, 1C / MoySklad'],
        gifts: ['AI agent for Instagram: makes reels and posts, runs the account, answers customers in DMs and sends leads to your CRM — 3 months free', 'Guarantee: no leads in the first month — we rework the first screen and copy for free'] }
    ],
    free_all: 'Free with every plan: on-site live chat, leads in Google Sheets, visit counter, a third language (English).',
    parts: 'You can build your site piece by piece — a plan isn’t required. But a plan works out cheaper.',
    extras_title: 'Integrations and add-ons', extras_sub: 'Add them to any plan or build a site of your own',
    extras_note: 'Some integrations are already included in the plans — no need to buy them separately.', inc: (p) => `included in ${p}`,
    extras: [
      { g: 'Sales and payments', items: [
        ['Online payments: first system', '$79', 'Click, Payme or Uzum — Uzcard and Humo cards', 'Gold, Platinum, VIP'],
        ['Each additional payment system', '$19', '', 'Platinum (2 more systems), VIP'],
        ['Online store cart', '$29', '', 'Platinum, VIP'],
        ['CRM: amoCRM or Bitrix24', '$89', 'Website leads go straight to your CRM', 'Gold, Platinum, VIP'],
        ['1C / MoySklad', 'from $199', 'Products, prices and stock update automatically', 'VIP'],
        ['Customer account', '$139', '', 'Platinum, VIP'],
        ['Price calculator', 'from $49', 'Simple — up to 5 parameters', 'Gold, Platinum, VIP'] ] },
      { g: 'Customers and trust', items: [
        ['Telegram bot (mini app)', '$299', 'Leads 24/7, FAQs, catalog, broadcasts', 'Platinum, VIP'],
        ['AI consultant on your site', '$399', 'Answers customers like a manager; AI usage billed separately', 'VIP'],
        ['SMS notifications (Eskiz.uz)', '$39', 'The SMS themselves are billed separately', 'Gold, Platinum, VIP'],
        ['Company profile on maps', '$49', 'Google, Yandex and 2GIS — all three', 'Silver, Gold, Platinum, VIP'],
        ['Google and Yandex reviews on your site', '$29', '', 'Silver, Gold, Platinum, VIP'],
        ['Instagram feed on your site', '$6', '', 'Silver, Gold, Platinum, VIP'] ] }
    ],
    bonus_title: 'Leadex bonuses — free', bonus_sub: 'Free with any plan and with a site built piece by piece.',
    bonus: ['On-site live chat — you reply from Telegram', 'Leads in Google Sheets', 'Third language — English', 'Help choosing and setting up a domain', 'Video guide: how to change texts, prices and photos yourself', 'QR code for your site — for business cards, storefronts, menus', '1-year guarantee: if it breaks through our fault, we fix it for free', 'First month of analytics with a presentation — free'],
    monthly_title: 'Monthly services',
    monthly: [
      ['Site support', '$40/mo', 'Small edits, updates, uptime monitoring'],
      ['Analytics with a presentation', '$39/mo', 'Once a month: how many visitors, where from, how many leads and what to improve'],
      ['AI agent for Instagram', '$149/mo', 'After the 3 free months in VIP'],
      ['Annual subscription', '$799/yr', 'Support + analytics for 12 months instead of $948', true]
    ],
    perks: [['5% off', 'when you pay 100% upfront'], ['Refer a friend', '10% of their order or a month of free support'], ['Upgrade', 'move to a higher plan within 3 months and pay only the difference']],
    table_show: 'Compare all plans', table_hide: 'Hide comparison', table_what: 'What’s included',
    cmp: [
      { g: 'Basics', rows: [
        ['Timeline', '7 days', '14 days', '30 days', '30 days'],
        ['Pages', '1', 'up to 10', 'up to 15', 'up to 15'],
        ['Three languages: RU, UZ, EN', '✓', '✓', '✓', '✓'],
        ['Leads in Telegram', '✓', '✓', '✓', '✓'],
        ['Catalog with filters', '—', '✓', '✓', '✓'],
        ['Google and Yandex search', '—', '✓', '✓', '✓'],
        ['Custom design', '—', '—', '✓', '✓'] ] },
      { g: 'Integrations', rows: [
        ['Maps, reviews, Instagram', '✓', '✓', '✓', '✓'],
        ['Online payments', '—', '1 system', '3 systems', '✓'],
        ['CRM, SMS, calculator', '—', '✓', '✓', '✓'],
        ['Cart and customer account', '—', '—', '✓', '✓'],
        ['Telegram bot 24/7', '—', '—', '✓', '✓'],
        ['AI consultant, 1C / MoySklad', '—', '—', '—', '✓'],
        ['AI agent for Instagram', '—', '—', '—', '3 months'] ] },
      { g: 'Support', rows: [
        ['Revisions', '5', '10', '∞ 1 month', '∞ 3 months'],
        ['1-year guarantee', '✓', '✓', '✓', '✓'],
        ['Leads guarantee', '—', '—', '—', '✓'] ] }
    ],
    faq_title: 'Terms of work',
    faq: [
      ['How does payment work?', '100% before we start — with 5% off. Or 50% before we start and 50% on delivery. Prices are in US dollars, paid in UZS at the Central Bank rate on the day of payment.'],
      ['Are the domain and hosting included?', 'No, they are paid separately. You buy the domain yourself and remain its owner. We’ll tell you where to buy it and set everything up for free.'],
      ['When does the timeline start?', 'From the day we have your payment, a completed brief and all materials: texts, photos, logo. If materials are delayed, the deadline moves accordingly.'],
      ['What counts as a revision?', 'A small change — text, photo, price, button color — counts toward your plan’s revisions. A big one — a new section, a new feature, a different design — is priced separately by agreement.'],
      ['What is paid separately?', 'You pay third-party services directly: SMS (Eskiz), AI subscription, CRM and 1C licenses, payment system fees. The contract with Click, Payme or Uzum is signed by the business owner — we help you connect. The AI consultant and 1C / MoySklad are not included in Silver, Gold and Platinum — you can add them. VIP includes everything.'],
      ['Is there a guarantee?', 'All plans come with a 1-year guarantee: if something stops working through our fault, we fix it for free. VIP adds one more: no leads in the first month — we rework the first screen and copy for free.'],
      ['Can prices go up?', 'Prices hold throughout 2027 for contracts signed under this price list. They may rise soon — lock in your terms now.'],
      ['Not sure which plan to choose?', 'Start with Silver or Gold — you can move to a higher plan within 3 months and pay only the difference. Or tell us about your business — we’ll pick a plan and price your site for free.']
    ],
    steps_title: 'How we work',
    steps: [
      ['Request', 'You tell us briefly about your business'],
      ['Brief', 'We fill in a questionnaire together: what the site needs'],
      ['Payment', '100% or 50 / 50'],
      ['Site', 'We build it on schedule and show you'],
      ['Revisions', 'We refine it based on your feedback'],
      ['Launch', 'The site is live, leads come to Telegram']
    ],
    cta_title: 'Answer 4 questions and get a price for your site',
    cta_sub: 'We’ll reply in Telegram within a day',
    cta_btn: 'Start the quiz',
    phone: '[Phone]', copy: '© 2026 Leadex, Tashkent',
    q_step: (n) => `Step ${n} of 4`, q_time: '~1 minute', q_done_label: 'Done',
    quiz: [
      { q: 'What’s your business?', o: ['Beauty salon', 'Dental clinic', 'Learning center', 'Shop', 'Café', 'Other'] },
      { q: 'What do you need?', o: ['A simple site', 'A site with a catalog', 'Site + Telegram bot', 'Not sure yet'] },
      { q: 'When do you need it?', o: ['As soon as possible', 'Within a month', 'Just looking around'] }
    ],
    q_pack: (p) => `The ${p} plan suits you`,
    q_price: (p) => `From ${p}. Leave your contact and we’ll send an exact quote in Telegram.`,
    q_name: 'Your name', q_name_ph: 'For example, Aziz',
    q_contact: 'Phone or Telegram', q_contact_ph: '+998 __ ___ __ __',
    q_send: 'Get a quote', q_sending: 'Sending…',
    q_back: '← Back', q_close: 'Close',
    q_need: 'Enter your name and a phone number or Telegram',
    q_wait: 'Your request has already been sent. Wait a minute and try again.',
    q_fail: 'We couldn’t send your request. Call us and we’ll help right away.',
    q_thanks: 'Thank you!', q_thanks_sub: 'We’ll message you in Telegram within a day.',
    c_back: '← Back', c_all: '← All projects', c_niche: 'Industry', c_pack: 'Plan', c_term: 'Timeline', c_langs: 'Languages',
    c_open: 'Open the site ↗',
    c_task: '01 · The task', c_did: '02 · What we did', c_phone: '03 · How it looks on a phone', c_result: '04 · The result',
    c_next: 'Next project', c_cta: 'Want a site like this?', c_cta_sub: 'Answer 4 questions and we’ll send a price in Telegram',
    c_days: 'days', c_from_brief: 'from brief to launch',
    c_shot: '[Site home screen — desktop screenshot]', c_screen: (n) => `[Screen ${n}]`,
    c_open_cursor: 'Open', c_title: 'project',
    shot: '[Site screenshot]'
  }
};

// Тексты главной (макет 2026-12)
Object.assign(window.I18N.ru, {
  title: 'LEADEX. Эксперты по лидам и воронкам',
  descr: 'Студия сайтов в Ташкенте. Сайты любой сложности для любого бизнеса: от визитки до интернет-магазина. RU, UZ, EN, заявки в Telegram.',
  v_h1: 'Эксперты по лидам и <i>воронкам.</i>',
  v_lead: 'Неважно, чем вы занимаетесь, — мы соберём сайт любой сложности под ваш бизнес: от простой визитки до интернет-магазина.',
  v_btn1: 'Обсудить проект', v_btn2: 'Наше портфолио',
  asm_nav: ['Услуги', 'Цены', 'Контакты'], asm_h: 'Ваш бизнес', asm_p: 'Клиенты находят вас сами', asm_btn: 'Оставить заявку',
  asm_cards: ['Услуга 1', 'Услуга 2', 'Услуга 3'], asm_form: ['Имя', 'Телефон', 'Отправить'],
  v_conn: 'Интеграции, которые подключим к вашему сайту',
  conn: ['Telegram', 'Instagram', 'WhatsApp', 'Google Таблицы', 'Google', 'Яндекс', '2GIS', 'Click', 'Payme', 'Uzum', 'amoCRM', 'Битрикс24', '1С', 'МойСклад', 'iiko', 'Eskiz SMS'],
  v_glue_chip: 'зачем сайт',
  v_glue: 'Мы не продаём визитки. Мы <i>запускаем</i> бизнес.',
  v_glue_p: 'Каждый клиент Leadex получает пакет бонусов бесплатно — без доплат и скрытых условий.',
  bn: [['Онлайн-чат на сайте', 'Отвечаете клиентам прямо из Telegram'], ['Заявки в Google Таблицу', 'Все заявки сохраняются автоматически'], ['Третий язык — английский', 'Добавим к русскому и узбекскому'], ['Помощь с доменом', 'Подскажем, где купить, и всё настроим'], ['Видео-инструкция', 'Как самому менять тексты, цены и фото'], ['QR-код на сайт', 'Для визиток, витрины и меню'], ['Гарантия 1 год', 'Сломалось по нашей вине — исправим'], ['Месяц аналитики', 'Первый месяц с презентацией']],
  bn_on: 'активирован',
  v_tg_h: 'Заявки там, где вы <i>уже</i> есть',
  v_tg_p: 'Не нужно заходить в админку. Заявка приходит в Telegram — отвечаете клиенту в одно касание.',
  v_tg_from: 'Leadex · бот', v_tg_now: 'сейчас', v_tg_msg: 'Новая заявка с сайта',
  v_tg_lwho: 'Клиент:', v_tg_lwhat: 'Услуга:', v_tg_who: 'Мадина, +998 90 *** ** 12', v_tg_what: 'Маникюр, завтра в 15:00',
  v_tg_b1: 'Позвонить', v_tg_b2: 'Позже',
  v_bars_h: 'Каждая заявка <i>на учёте</i>',
  v_bars_p: 'Каждая заявка с сайта автоматически сохраняется в Google Таблицу со всеми данными клиента и параллельно приходит в Telegram-бот.',
  sh_title: 'Заявки с сайта', sh_cols: ['Дата', 'Имя', 'Телефон', 'Услуга', 'Статус'], sh_new: 'Новая', sh_work: 'В работе',
  sh_leads: [['Салон красоты', 'Мадина', '+998 90 *** ** 12', 'Маникюр'], ['Кафе', 'Тимур', '+998 93 *** ** 40', 'Стол на 4'], ['Магазин', 'Азиз', '+998 97 *** ** 05', 'Заказ с сайта'], ['Клиника', 'Нигора', '+998 99 *** ** 71', 'Приём врача'], ['Учебный центр', 'Камила', '+998 94 *** ** 33', 'Пробный урок']],
  ab_h: 'Мы — Leadex.',
  ab: [['Кто мы.', 'Студия сайтов из Ташкента. Делаем сайты, которые работают на бизнес.'], ['Что делаем.', 'Сайты под ключ — от визитки до интернет-магазина, с заявками в Telegram.'], ['Для кого.', 'Для любого бизнеса — от салона до производства.'], ['Зачем.', 'Чтобы клиенты находили вас сами, без лишних затрат.'], ['Почему мы.', 'Прорабатываем каждую деталь и даём гарантию.'], ['Как работаем.', 'Фиксированная цена, понятные этапы, запуск от 7 дней.']],
  v_bento_chip: 'надёжность',
  v_bento_h: 'Проработаем каждый <i>пиксель.</i>',
  v_bento_p: 'Быстрая загрузка, три языка и удобство на любом устройстве — телефоне, компьютере, планшете. Проработаем каждую деталь, чтобы клиенту было приятно пользоваться вашим сайтом.',
  v_b1: 'Три языка в каждом сайте', v_b1p: 'Русский, узбекский и английский — клиент выбирает сам, одной кнопкой',
  v_b2: 'Открывается мгновенно', v_b2p: 'Лёгкие страницы без лишнего. Даже на слабом мобильном интернете.',
  v_b3: 'Удобно с любого устройства', v_b3p: 'Телефон, планшет или компьютер — сайт одинаково удобен везде',
  v_speed: ['телефон', 'компьютер', 'планшет'],
  v_stats_chip: 'в цифрах',
  v_stats_h: 'Говорим <i>цифрами.</i>',
  v_stats: [['7', 'дней', 'самый быстрый запуск'], ['3', 'языка', 'в каждом сайте'], ['24/7', '', 'сайт работает за вас'], ['1', 'год', 'гарантия после запуска'], ['8', 'бонусов', 'бесплатно каждому клиенту']],
  v_cta_h: 'Сайт, который вы <i>давно</i> хотели.',
  v_cta_p: 'Ответьте на 4 вопроса — пришлём цену в Telegram в течение дня.',
  v_cta_ph: 'Ваш Telegram или телефон', v_cta_btn: 'Узнать цену'
});
Object.assign(window.I18N.uz, {
  title: 'LEADEX. Lidlar va voronkalar ekspertlari',
  descr: 'Toshkentdagi saytlar studiyasi. Har qanday biznes uchun har qanday murakkablikdagi saytlar: vizitkadan internet-do‘kongacha. RU, UZ, EN, arizalar Telegramda.',
  v_h1: 'Lidlar va <i>voronkalar</i> ekspertlari.',
  v_lead: 'Nima bilan shug‘ullanishingizdan qat’i nazar, biznesingizga mos har qanday murakkablikdagi saytni yig‘ib beramiz: oddiy vizitkadan internet-do‘kongacha.',
  v_btn1: 'Loyihani muhokama qilish', v_btn2: 'Portfoliomiz',
  asm_nav: ['Xizmatlar', 'Narxlar', 'Aloqa'], asm_h: 'Sizning biznesingiz', asm_p: 'Mijozlar sizni o‘zi topadi', asm_btn: 'Ariza qoldirish',
  asm_cards: ['1-xizmat', '2-xizmat', '3-xizmat'], asm_form: ['Ism', 'Telefon', 'Yuborish'],
  v_conn: 'Saytingizga ulab beradigan integratsiyalarimiz',
  conn: ['Telegram', 'Instagram', 'WhatsApp', 'Google Jadval', 'Google', 'Yandex', '2GIS', 'Click', 'Payme', 'Uzum', 'amoCRM', 'Bitrix24', '1C', 'MoySklad', 'iiko', 'Eskiz SMS'],
  v_glue_chip: 'sayt nima uchun',
  v_glue: 'Biz vizitka sotmaymiz. Biz biznesni <i>ishga tushiramiz.</i>',
  v_glue_p: 'Leadex’ning har bir mijozi bonuslar to‘plamini bepul oladi — qo‘shimcha to‘lov va yashirin shartlarsiz.',
  bn: [['Saytda onlayn-chat', 'Mijozlarga Telegramdan javob berasiz'], ['Arizalar Google Jadvalda', 'Barcha arizalar avtomatik saqlanadi'], ['Uchinchi til — ingliz tili', 'Rus va o‘zbek tillariga qo‘shib beramiz'], ['Domen bo‘yicha yordam', 'Qayerdan olishni aytamiz va sozlaymiz'], ['Video-qo‘llanma', 'Matn, narx va rasmlarni o‘zingiz o‘zgartirasiz'], ['Sayt uchun QR-kod', 'Vizitka, vitrina va menyu uchun'], ['1 yillik kafolat', 'Bizning aybimiz bilan buzilsa, tuzatamiz'], ['Bir oylik analitika', 'Birinchi oy taqdimot bilan']],
  bn_on: 'faollashdi',
  v_tg_h: 'Arizalar siz <i>allaqachon</i> bor joyda',
  v_tg_p: 'Admin panelga kirish shart emas. Ariza Telegramga keladi — mijozga bir bosishda javob berasiz.',
  v_tg_from: 'Leadex · bot', v_tg_now: 'hozir', v_tg_msg: 'Saytdan yangi ariza',
  v_tg_lwho: 'Mijoz:', v_tg_lwhat: 'Xizmat:', v_tg_who: 'Madina, +998 90 *** ** 12', v_tg_what: 'Manikyur, ertaga 15:00 da',
  v_tg_b1: 'Qo‘ng‘iroq', v_tg_b2: 'Keyinroq',
  v_bars_h: 'Har bir ariza <i>hisobda</i>',
  v_bars_p: 'Saytdan kelgan har bir ariza mijozning barcha ma’lumotlari bilan avtomatik Google Jadvalga saqlanadi va shu zahoti Telegram-botga ham keladi.',
  sh_title: 'Saytdan arizalar', sh_cols: ['Sana', 'Ism', 'Telefon', 'Xizmat', 'Holat'], sh_new: 'Yangi', sh_work: 'Jarayonda',
  sh_leads: [['Go‘zallik saloni', 'Madina', '+998 90 *** ** 12', 'Manikyur'], ['Kafe', 'Timur', '+998 93 *** ** 40', '4 kishilik stol'], ['Do‘kon', 'Aziz', '+998 97 *** ** 05', 'Saytdan buyurtma'], ['Klinika', 'Nigora', '+998 99 *** ** 71', 'Shifokor qabuli'], ['O‘quv markazi', 'Kamila', '+998 94 *** ** 33', 'Sinov darsi']],
  ab_h: 'Biz — Leadex.',
  ab: [['Biz kimmiz.', 'Toshkentdagi saytlar studiyasi. Biznes uchun ishlaydigan saytlar qilamiz.'], ['Nima qilamiz.', 'Tayyor saytlar — vizitkadan internet-do‘kongacha, arizalar Telegramga keladi.'], ['Kimlar uchun.', 'Har qanday biznes uchun — salondan ishlab chiqarishgacha.'], ['Nima uchun.', 'Mijozlar sizni ortiqcha xarajatsiz o‘zi topishi uchun.'], ['Nega aynan biz.', 'Har bir detalga e’tibor beramiz va kafolat beramiz.'], ['Qanday ishlaymiz.', 'Qat’iy narx, tushunarli bosqichlar, 7 kundan ishga tushirish.']],
  v_bento_chip: 'ishonchlilik',
  v_bento_h: 'Har bir <i>pikselni</i> puxta ishlaymiz.',
  v_bento_p: 'Tez yuklanish, uchta til va istalgan qurilmada qulaylik — telefon, kompyuter, planshet. Mijozga saytingizdan foydalanish yoqimli bo‘lishi uchun har bir detalni puxta ishlaymiz.',
  v_b1: 'Har bir saytda uchta til', v_b1p: 'Rus, o‘zbek va ingliz tillari — mijoz bir tugma bilan o‘zi tanlaydi',
  v_b2: 'Bir zumda ochiladi', v_b2p: 'Ortiqchasiz yengil sahifalar. Sust mobil internetda ham.',
  v_b3: 'Istalgan qurilmada qulay', v_b3p: 'Telefon, planshet yoki kompyuter — sayt hamma joyda birdek qulay',
  v_speed: ['telefon', 'kompyuter', 'planshet'],
  v_stats_chip: 'raqamlarda',
  v_stats_h: '<i>Raqamlar</i> bilan gapiramiz.',
  v_stats: [['7', 'kun', 'eng tez ishga tushirish'], ['3', 'til', 'har bir saytda'], ['24/7', '', 'sayt siz uchun ishlaydi'], ['1', 'yil', 'ishga tushgach kafolat'], ['8', 'bonus', 'har bir mijozga bepul']],
  v_cta_h: 'Siz <i>ancha</i> vaqtdan beri xohlagan sayt.',
  v_cta_p: '4 savolga javob bering — narxni bir kun ichida Telegramga yuboramiz.',
  v_cta_ph: 'Telegram yoki telefoningiz', v_cta_btn: 'Narxni bilish'
});
Object.assign(window.I18N.en, {
  title: 'LEADEX. Experts in leads and funnels',
  descr: 'Web studio in Tashkent. Websites of any complexity for any business, from a simple business card site to an online store. RU, UZ, EN, leads in Telegram.',
  v_h1: 'Experts in leads and <i>funnels.</i>',
  v_lead: 'Whatever you do, we’ll build a site of any complexity for your business — from a simple business card page to an online store.',
  v_btn1: 'Discuss a project', v_btn2: 'Our portfolio',
  asm_nav: ['Services', 'Prices', 'Contacts'], asm_h: 'Your business', asm_p: 'Customers find you on their own', asm_btn: 'Send a request',
  asm_cards: ['Service 1', 'Service 2', 'Service 3'], asm_form: ['Name', 'Phone', 'Send'],
  v_conn: 'Integrations we’ll connect to your site',
  conn: ['Telegram', 'Instagram', 'WhatsApp', 'Google Sheets', 'Google', 'Yandex', '2GIS', 'Click', 'Payme', 'Uzum', 'amoCRM', 'Bitrix24', '1C', 'MoySklad', 'iiko', 'Eskiz SMS'],
  v_glue_chip: 'why a website',
  v_glue: 'We don’t sell business cards. We <i>launch</i> businesses.',
  v_glue_p: 'Every Leadex client gets a bonus package for free — no extra fees, no hidden terms.',
  bn: [['On-site live chat', 'Reply to customers right from Telegram'], ['Leads in Google Sheets', 'Every lead is saved automatically'], ['Third language — English', 'On top of Russian and Uzbek'], ['Help with your domain', 'We’ll advise where to buy and set it up'], ['Video guide', 'Change texts, prices and photos yourself'], ['QR code for your site', 'For business cards, storefronts and menus'], ['1-year guarantee', 'If it breaks through our fault, we fix it'], ['A month of analytics', 'First month with a presentation']],
  bn_on: 'activated',
  v_tg_h: 'Leads where you <i>already</i> are',
  v_tg_p: 'No admin panel to log in to. Leads arrive in Telegram and you reply in one tap.',
  v_tg_from: 'Leadex · bot', v_tg_now: 'now', v_tg_msg: 'New lead from the site',
  v_tg_lwho: 'Client:', v_tg_lwhat: 'Service:', v_tg_who: 'Madina, +998 90 *** ** 12', v_tg_what: 'Manicure, tomorrow at 3 pm',
  v_tg_b1: 'Call', v_tg_b2: 'Later',
  v_bars_h: 'Every lead <i>accounted for</i>',
  v_bars_p: 'Every lead from the site is saved to Google Sheets automatically with all the customer’s details, and arrives in your Telegram bot at the same time.',
  sh_title: 'Website leads', sh_cols: ['Date', 'Name', 'Phone', 'Service', 'Status'], sh_new: 'New', sh_work: 'In progress',
  sh_leads: [['Beauty salon', 'Madina', '+998 90 *** ** 12', 'Manicure'], ['Café', 'Timur', '+998 93 *** ** 40', 'Table for 4'], ['Shop', 'Aziz', '+998 97 *** ** 05', 'Online order'], ['Clinic', 'Nigora', '+998 99 *** ** 71', 'Doctor visit'], ['Learning center', 'Kamila', '+998 94 *** ** 33', 'Trial lesson']],
  ab_h: 'We are Leadex.',
  ab: [['Who we are.', 'A web studio from Tashkent. We build sites that work for your business.'], ['What we do.', 'Turnkey sites — from business cards to online stores, with leads in Telegram.'], ['Who it’s for.', 'Any business — from a salon to a factory.'], ['Why.', 'So customers find you on their own, at no extra cost.'], ['Why us.', 'We work through every detail and back it with a guarantee.'], ['How we work.', 'Fixed price, clear stages, launch from 7 days.']],
  v_bento_chip: 'reliability',
  v_bento_h: 'We refine every <i>pixel.</i>',
  v_bento_p: 'Fast loading, three languages and comfort on any device — phone, computer, tablet. We work through every detail so your site is a pleasure to use.',
  v_b1: 'Three languages on every site', v_b1p: 'Russian, Uzbek and English — visitors choose with one button',
  v_b2: 'Opens instantly', v_b2p: 'Lightweight pages with nothing extra. Even on slow mobile internet.',
  v_b3: 'Great on any device', v_b3p: 'Phone, tablet or computer — the site is equally comfortable everywhere',
  v_speed: ['phone', 'computer', 'tablet'],
  v_stats_chip: 'in numbers',
  v_stats_h: 'We let the <i>numbers</i> talk.',
  v_stats: [['7', 'days', 'our fastest launch'], ['3', 'languages', 'on every site'], ['24/7', '', 'your site works for you'], ['1', 'year', 'guarantee after launch'], ['8', 'bonuses', 'free for every client']],
  v_cta_h: 'The site you’ve wanted for a <i>long</i> time.',
  v_cta_p: 'Answer 4 questions and we’ll send a price in Telegram within a day.',
  v_cta_ph: 'Your Telegram or phone', v_cta_btn: 'Get a price'
});

// Тексты светлой главной (2026-12): первый экран, «Наши последние проекты», «Что получит бизнес», подвал
Object.assign(window.I18N.ru, {
  hero_chip: 'Студия сайтов · Ташкент',
  v_btn2: 'Наши последние проекты',
  trust: [['7', '', 'дней — самый быстрый запуск'], ['3', '', 'языка в каждом сайте'], ['24', '/7', 'заявки в Telegram']],
  works_chip: 'Портфолио', works_title: 'Наши последние проекты', works_hint: 'Нажмите на проект — откроется его история',
  gains_chip: 'Зачем бизнесу сайт',
  gains_h: 'Что получит ваш <i>бизнес.</i>',
  gains_p: 'Сайт — это не визитка в интернете, а сотрудник, который каждый день приводит клиентов.',
  gains: [['Больше заявок', 'Клиент находит вас в поиске и пишет сразу, без звонков и ожидания.'], ['Работает 24/7', 'Сайт принимает заявки ночью и в выходные, пока вы отдыхаете.'], ['Доверие', 'Цены, работы и отзывы на одной странице. Клиенту проще решиться.'], ['Рост продаж', 'Каталог, корзина и оплата: сайт продаёт вместо менеджера.']],
  foot_h: 'Обсудим ваш сайт?', foot_p: 'Напишите в Telegram — ответим в течение дня.'
});
Object.assign(window.I18N.uz, {
  hero_chip: 'Saytlar studiyasi · Toshkent',
  v_btn2: 'So‘nggi loyihalarimiz',
  trust: [['7', '', 'kun — eng tez ishga tushirish'], ['3', '', 'til har bir saytda'], ['24', '/7', 'arizalar Telegramda']],
  works_chip: 'Portfolio', works_title: 'So‘nggi loyihalarimiz', works_hint: 'Loyihani bosing — uning tarixi ochiladi',
  gains_chip: 'Biznesga sayt nima uchun kerak',
  gains_h: 'Biznesingiz nimaga <i>ega bo‘ladi.</i>',
  gains_p: 'Sayt — internetdagi vizitka emas, balki har kuni mijoz olib keladigan xodim.',
  gains: [['Ko‘proq arizalar', 'Mijoz sizni qidiruvda topadi va qo‘ng‘iroqsiz, kutmasdan darhol yozadi.'], ['24/7 ishlaydi', 'Siz dam olayotganingizda sayt kechasi va dam olish kunlari ham ariza qabul qiladi.'], ['Ishonch', 'Narxlar, ishlar va sharhlar bitta sahifada. Mijozga qaror qilish osonroq.'], ['Savdo o‘sishi', 'Katalog, savat va to‘lov: sayt menejer o‘rniga sotadi.']],
  foot_h: 'Saytingizni muhokama qilamizmi?', foot_p: 'Telegramga yozing — bir kun ichida javob beramiz.'
});
Object.assign(window.I18N.en, {
  hero_chip: 'Web studio · Tashkent',
  v_btn2: 'Our latest projects',
  trust: [['7', '', 'days — our fastest launch'], ['3', '', 'languages in every site'], ['24', '/7', 'leads in Telegram']],
  works_chip: 'Portfolio', works_title: 'Our latest projects', works_hint: 'Tap a project to see its story',
  gains_chip: 'Why a business needs a website',
  gains_h: 'What your <i>business</i> gets.',
  gains_p: 'A website is not a business card online — it is an employee that brings in clients every day.',
  gains: [['More leads', 'Clients find you in search and message you right away, no calls or waiting.'], ['Works 24/7', 'Your site takes requests at night and on weekends while you rest.'], ['Trust', 'Prices, work and reviews on one page make it easier to decide.'], ['More sales', 'Catalog, cart and payment: the site sells instead of a manager.']],
  foot_h: 'Let’s talk about your website?', foot_p: 'Message us on Telegram — we reply within a day.'
});

// Этап 2 (2026-12): «Какие сайты мы делаем», витрина проектов, отрасли, «Почему Leadex»
Object.assign(window.I18N.ru, {
  types_chip: 'Что мы делаем', types_h: 'Какие сайты мы <i>делаем.</i>', types_p: 'Выберите тип сайта — покажем, как он работает.', types_btn: 'Узнать цену',
  types: [
    ['Лендинг / сайт-визитка', 'от 399 $ · 7 дней', 'Одна страница, которая быстро объясняет, чем вы занимаетесь, и собирает заявки.', ['5–7 блоков на одной странице', 'Заявки сразу в Telegram', 'Карта и кнопки мессенджеров']],
    ['Сайт компании с каталогом', 'от 749 $ · 14 дней', 'Несколько страниц: услуги или товары с фильтрами, цены, команда и контакты.', ['До 10 страниц', 'Каталог с фильтрами и кнопкой «Заказать»', 'Сайт в поиске Google и Яндекс']],
    ['Интернет-магазин', 'от 1299 $ · 30 дней', 'Корзина, оформление заказа и онлайн-оплата: сайт продаёт без менеджера.', ['Корзина и личный кабинет', 'Оплата Click, Payme, Uzum', 'Индивидуальный дизайн']],
    ['Telegram-бот (мини-приложение)', '299 $', 'Каталог и запись прямо в Telegram: клиенту ничего не нужно устанавливать.', ['Заявки и запись 24/7', 'Каталог и рассылки', 'Работает вместе с сайтом']]
  ],
  dm: { url: ['vash-sayt.uz', 'vash-sayt.uz/katalog', 'vash-magazin.uz', 't.me/vash_bot'], order: 'Записаться', sent: 'Новая заявка в Telegram', all: 'Все', f1: 'Новинки', f2: 'Хиты', buy: 'Заказать', cart: 'В корзину', sum: 'сум', total: 'Итого', pay: 'Оплата', paid: 'Оплачено', bot: 'Ваш бот', bot1: 'Здравствуйте! Чем помочь?', cat: 'Каталог', bot2: 'Записаться', bot3: 'Выберите время', bot4: 'Вы записаны на 15:00' },
  sc_case: 'Смотреть сайт', works_hint: 'Выберите проект — покажем его на компьютере и телефоне.',
  ind_chip: 'Отрасли', ind_h: 'Сайты для любой <i>отрасли.</i>', ind_p: 'Знаем, что важно клиентам в каждой нише. Отмеченные плитки ведут на наши работы.', ind_case: 'Сайт',
  ind: ['Салоны красоты', 'Стоматологии', 'Клиники', 'Учебные центры', 'Магазины', 'Кафе и рестораны', 'Отели и туризм', 'Автосервисы', 'Строительство и ремонт', 'Недвижимость', 'Услуги для бизнеса', 'Производство'],
  ab_h: 'Почему Leadex.',
  ab: [['Цена не вырастет.', 'Стоимость фиксируем в договоре до начала работы.'], ['Запуск от 7 дней.', 'Срок прописан в тарифе, этапы понятны заранее.'], ['Заявки сразу в Telegram.', 'И копия каждой заявки в Google Таблице.'], ['Три языка без доплаты.', 'Русский, узбекский и английский в каждом сайте.'], ['Домен — ваш.', 'Покупаете его сами и остаётесь владельцем, мы всё настроим.'], ['Гарантия и поддержка.', '1 год гарантии, дальше — поддержка по желанию.']]
});
Object.assign(window.I18N.uz, {
  types_chip: 'Nima qilamiz', types_h: 'Qanday saytlar <i>qilamiz.</i>', types_p: 'Sayt turini tanlang — qanday ishlashini ko‘rsatamiz.', types_btn: 'Narxni bilish',
  types: [
    ['Lending / sayt-vizitka', '399 $ dan · 7 kun', 'Nima bilan shug‘ullanishingizni tez tushuntiradigan va arizalar yig‘adigan bitta sahifa.', ['Bir sahifada 5–7 blok', 'Arizalar darhol Telegramga', 'Xarita va messenjer tugmalari']],
    ['Katalogli kompaniya sayti', '749 $ dan · 14 kun', 'Bir nechta sahifa: filtrli xizmatlar yoki tovarlar, narxlar, jamoa va kontaktlar.', ['10 sahifagacha', 'Filtrli va «Buyurtma» tugmali katalog', 'Sayt Google va Yandex qidiruvida']],
    ['Internet-do‘kon', '1299 $ dan · 30 kun', 'Savat, buyurtma rasmiylashtirish va onlayn to‘lov: sayt menejersiz sotadi.', ['Savat va shaxsiy kabinet', 'Click, Payme, Uzum orqali to‘lov', 'Individual dizayn']],
    ['Telegram-bot (mini-ilova)', '299 $', 'Katalog va yozilish to‘g‘ridan-to‘g‘ri Telegramda: mijoz hech narsa o‘rnatmaydi.', ['Arizalar va yozilish 24/7', 'Katalog va xabar yuborish', 'Sayt bilan birga ishlaydi']]
  ],
  dm: { url: ['sizning-sayt.uz', 'sizning-sayt.uz/katalog', 'sizning-dokon.uz', 't.me/sizning_bot'], order: 'Yozilish', sent: 'Telegramga yangi ariza', all: 'Hammasi', f1: 'Yangilar', f2: 'Xitlar', buy: 'Buyurtma', cart: 'Savatga', sum: 'so‘m', total: 'Jami', pay: 'To‘lov', paid: 'To‘landi', bot: 'Sizning botingiz', bot1: 'Assalomu alaykum! Qanday yordam beray?', cat: 'Katalog', bot2: 'Yozilish', bot3: 'Vaqtni tanlang', bot4: 'Siz 15:00 ga yozildingiz' },
  sc_case: 'Saytni ko‘rish', works_hint: 'Loyihani tanlang — uni kompyuter va telefonda ko‘rsatamiz.',
  ind_chip: 'Sohalar', ind_h: 'Har qanday <i>soha</i> uchun saytlar.', ind_p: 'Har bir sohada mijozlar uchun nima muhimligini bilamiz. Belgilangan plitkalar ishlarimizga olib boradi.', ind_case: 'Sayt',
  ind: ['Go‘zallik salonlari', 'Stomatologiyalar', 'Klinikalar', 'O‘quv markazlari', 'Do‘konlar', 'Kafe va restoranlar', 'Mehmonxona va turizm', 'Avtoservislar', 'Qurilish va ta’mir', 'Ko‘chmas mulk', 'Biznes uchun xizmatlar', 'Ishlab chiqarish'],
  ab_h: 'Nega Leadex.',
  ab: [['Narx oshmaydi.', 'Narxni ish boshlanishidan oldin shartnomada qotiramiz.'], ['7 kundan ishga tushirish.', 'Muddat tarifda yozilgan, bosqichlar oldindan aniq.'], ['Arizalar darhol Telegramda.', 'Har bir arizaning nusxasi Google Jadvalda.'], ['Uchta til qo‘shimcha to‘lovsiz.', 'Har bir saytda rus, o‘zbek va ingliz tillari.'], ['Domen — sizniki.', 'Uni o‘zingiz sotib olasiz va egasi bo‘lib qolasiz, hammasini sozlab beramiz.'], ['Kafolat va qo‘llab-quvvatlash.', '1 yil kafolat, keyin — xohishingizga ko‘ra qo‘llab-quvvatlash.']]
});
Object.assign(window.I18N.en, {
  types_chip: 'What we build', types_h: 'The websites we <i>build.</i>', types_p: 'Pick a type and we’ll show you how it works.', types_btn: 'Get a price',
  types: [
    ['Landing page / business card site', 'from $399 · 7 days', 'One page that quickly explains what you do and collects leads.', ['5–7 sections on one page', 'Leads go straight to Telegram', 'Map and messenger buttons']],
    ['Company site with a catalog', 'from $749 · 14 days', 'Several pages: services or products with filters, prices, team and contacts.', ['Up to 10 pages', 'Catalog with filters and an “Order” button', 'Your site in Google and Yandex search']],
    ['Online store', 'from $1299 · 30 days', 'Cart, checkout and online payment: the site sells without a manager.', ['Cart and customer account', 'Click, Payme, Uzum payments', 'Custom design']],
    ['Telegram bot (mini app)', '$299', 'Catalog and booking right inside Telegram: customers install nothing.', ['Leads and booking 24/7', 'Catalog and broadcasts', 'Works together with your site']]
  ],
  dm: { url: ['your-site.uz', 'your-site.uz/catalog', 'your-store.uz', 't.me/your_bot'], order: 'Book now', sent: 'New lead in Telegram', all: 'All', f1: 'New', f2: 'Hits', buy: 'Order', cart: 'Add to cart', sum: 'UZS', total: 'Total', pay: 'Payment', paid: 'Paid', bot: 'Your bot', bot1: 'Hello! How can we help?', cat: 'Catalog', bot2: 'Book', bot3: 'Choose a time', bot4: 'You’re booked for 15:00' },
  sc_case: 'View the site', works_hint: 'Pick a project to see it on a computer and a phone.',
  ind_chip: 'Industries', ind_h: 'Websites for any <i>industry.</i>', ind_p: 'We know what matters to customers in each niche. Marked tiles lead to our work.', ind_case: 'Site',
  ind: ['Beauty salons', 'Dental clinics', 'Clinics', 'Learning centers', 'Shops', 'Cafés and restaurants', 'Hotels and travel', 'Car services', 'Construction and repair', 'Real estate', 'Business services', 'Manufacturing'],
  ab_h: 'Why Leadex.',
  ab: [['The price won’t grow.', 'We fix the cost in the contract before work starts.'], ['Launch from 7 days.', 'The timeline is set in your plan, every stage is clear upfront.'], ['Leads straight to Telegram.', 'Plus a copy of every lead in Google Sheets.'], ['Three languages, no extra fee.', 'Russian, Uzbek and English on every site.'], ['The domain is yours.', 'You buy it and stay its owner; we set everything up.'], ['Guarantee and support.', '1-year guarantee, then support if you want it.']]
});

// Этапы разработки (2026-12): номер, этап, что делаем, что вы получаете
Object.assign(window.I18N.ru, {
  steps_title: 'Этапы <i>разработки.</i>',
  steps_p: 'Шесть шагов от заявки до запуска. На каждом понятно, что мы делаем и что вы получаете.',
  steps_get: 'Вы получаете', steps_prev: 'Предыдущий этап', steps_next: 'Следующий этап', steps_cta: 'Первый шаг бесплатный: подберём тариф и посчитаем ваш сайт.', steps_btn: 'Обсудить проект',
  steps: [
    ['Заявка и знакомство', 'Рассказываете о бизнесе в Telegram или по телефону. Разбираемся, что нужно, и подбираем тариф.', 'Цену и срок до начала работы'],
    ['Бриф', 'Вместе заполняем анкету: какие блоки, тексты, фото и языки нужны на сайте.', 'План сайта и список материалов'],
    ['Договор и оплата', '100% сразу со скидкой 5% или 50 / 50. Срок считаем с дня оплаты и получения материалов.', 'Договор с фиксированной ценой и сроком'],
    ['Дизайн и разработка', 'Делаем сайт в срок тарифа — 7, 14 или 30 дней. Три языка и удобство на телефоне с первого дня.', 'Готовый сайт на показ'],
    ['Правки', 'Дорабатываем по вашим замечаниям: от 5 правок в Silver до правок без ограничений в Platinum и VIP.', 'Сайт, который вас устраивает'],
    ['Запуск', 'Подключаем домен, заявки в Telegram и Google Таблицу, присылаем видео-инструкцию по управлению сайтом.', 'Работающий сайт и 1 год гарантии']
  ]
});
Object.assign(window.I18N.uz, {
  steps_title: 'Ishlab chiqish <i>bosqichlari.</i>',
  steps_p: 'Arizadan ishga tushirishgacha olti qadam. Har birida nima qilishimiz va nima olishingiz aniq.',
  steps_get: 'Siz olasiz', steps_prev: 'Oldingi bosqich', steps_next: 'Keyingi bosqich', steps_cta: 'Birinchi qadam bepul: tarifni tanlab, saytingizni hisoblab beramiz.', steps_btn: 'Loyihani muhokama qilish',
  steps: [
    ['Ariza va tanishuv', 'Biznesingiz haqida Telegramda yoki telefonda aytib berasiz. Nima kerakligini aniqlab, tarif tanlaymiz.', 'Ish boshlanishidan oldin narx va muddat'],
    ['Brif', 'Birgalikda anketa to‘ldiramiz: saytga qanday bloklar, matnlar, rasmlar va tillar kerak.', 'Sayt rejasi va materiallar ro‘yxati'],
    ['Shartnoma va to‘lov', 'Birdaniga 100% 5% chegirma bilan yoki 50 / 50. Muddat to‘lov va materiallar olingan kundan hisoblanadi.', 'Qat’iy narx va muddatli shartnoma'],
    ['Dizayn va ishlab chiqish', 'Saytni tarif muddatida qilamiz — 7, 14 yoki 30 kun. Birinchi kundan uchta til va telefonda qulaylik.', 'Ko‘rsatishga tayyor sayt'],
    ['Tuzatishlar', 'Izohlaringiz bo‘yicha qayta ishlaymiz: Silverda 5 ta tuzatishdan Platinum va VIPda cheksiz tuzatishgacha.', 'Sizga ma’qul bo‘lgan sayt'],
    ['Ishga tushirish', 'Domenni ulaymiz, arizalarni Telegram va Google Jadvalga yo‘naltiramiz, saytni boshqarish bo‘yicha video-qo‘llanma yuboramiz.', 'Ishlayotgan sayt va 1 yil kafolat']
  ]
});
Object.assign(window.I18N.en, {
  steps_title: 'Development <i>stages.</i>',
  steps_p: 'Six steps from request to launch. At each one it’s clear what we do and what you get.',
  steps_get: 'You get', steps_prev: 'Previous stage', steps_next: 'Next stage', steps_cta: 'The first step is free: we’ll pick a plan and price your site.', steps_btn: 'Discuss a project',
  steps: [
    ['Request and intro', 'You tell us about your business in Telegram or by phone. We work out what you need and pick a plan.', 'A price and timeline before work starts'],
    ['Brief', 'We fill in a questionnaire together: which sections, texts, photos and languages the site needs.', 'A site plan and a list of materials'],
    ['Contract and payment', '100% upfront with 5% off, or 50 / 50. The timeline starts once we have payment and materials.', 'A contract with a fixed price and timeline'],
    ['Design and development', 'We build the site within your plan’s timeline — 7, 14 or 30 days. Three languages and mobile-friendly from day one.', 'A finished site to review'],
    ['Revisions', 'We refine it based on your feedback: from 5 revisions in Silver to unlimited in Platinum and VIP.', 'A site you’re happy with'],
    ['Launch', 'We connect the domain, leads to Telegram and Google Sheets, and send a video guide to managing the site.', 'A live site and a 1-year guarantee']
  ]
});

// Форма «Оставить заявку» внизу главной (2026-12)
Object.assign(window.I18N.ru, {
  fm_h: 'Оставьте заявку — пришлём расчёт и примеры работ в течение дня',
  fm_need: 'Вам необходимо', fm_opts: ['Разработать сайт', 'Интернет-магазин', 'Telegram-бот', 'Доработать мой сайт', 'Другое'],
  fm_biz: 'Чем вы занимаетесь? (можно ссылку на сайт или Instagram)', fm_biz_ph: 'Например: мебель на заказ',
  fm_name: 'Ваше имя', fm_name_ph: 'Например, Азиз', fm_phone: 'Ваш телефон', fm_phone_ph: '+998 __ ___ __ __',
  fm_ok: 'Нажимая «Получить предложение», я даю согласие на обработку моих персональных данных',
  fm_btn: 'Получить предложение', fm_note: 'Заявка вас ни к чему не обязывает',
  fm_need_in: 'Напишите имя и телефон', fm_need_ok: 'Отметьте согласие на обработку данных',
  fm_done: 'Заявка отправлена!', fm_done_p: 'Свяжемся с вами в течение дня.', fm_again: 'Отправить ещё одну'
});
Object.assign(window.I18N.uz, {
  fm_h: 'Ariza qoldiring — bir kun ichida hisob-kitob va ish namunalarini yuboramiz',
  fm_need: 'Sizga kerak', fm_opts: ['Sayt yaratish', 'Internet-do‘kon', 'Telegram-bot', 'Saytimni yaxshilash', 'Boshqa'],
  fm_biz: 'Nima bilan shug‘ullanasiz? (sayt yoki Instagram havolasi ham mumkin)', fm_biz_ph: 'Masalan: buyurtma asosida mebel',
  fm_name: 'Ismingiz', fm_name_ph: 'Masalan, Aziz', fm_phone: 'Telefoningiz', fm_phone_ph: '+998 __ ___ __ __',
  fm_ok: '«Taklif olish» tugmasini bosib, shaxsiy ma’lumotlarimni qayta ishlashga roziligimni beraman',
  fm_btn: 'Taklif olish', fm_note: 'Ariza sizni hech narsaga majburlamaydi',
  fm_need_in: 'Ism va telefonni yozing', fm_need_ok: 'Ma’lumotlarni qayta ishlashga rozilikni belgilang',
  fm_done: 'Ariza yuborildi!', fm_done_p: 'Bir kun ichida siz bilan bog‘lanamiz.', fm_again: 'Yana bitta yuborish'
});
Object.assign(window.I18N.en, {
  fm_h: 'Leave a request and we’ll send a quote and examples of our work within a day',
  fm_need: 'You need', fm_opts: ['A new website', 'An online store', 'A Telegram bot', 'Improve my website', 'Something else'],
  fm_biz: 'What does your business do? (a website or Instagram link is fine)', fm_biz_ph: 'For example: custom furniture',
  fm_name: 'Your name', fm_name_ph: 'For example, Aziz', fm_phone: 'Your phone', fm_phone_ph: '+998 __ ___ __ __',
  fm_ok: 'By clicking “Get an offer” I agree to the processing of my personal data',
  fm_btn: 'Get an offer', fm_note: 'The request doesn’t commit you to anything',
  fm_need_in: 'Enter your name and phone', fm_need_ok: 'Tick the consent to data processing',
  fm_done: 'Request sent!', fm_done_p: 'We’ll get in touch within a day.', fm_again: 'Send another one'
});

/* Блок заявки: заголовок, контакты, варианты услуги */
Object.assign(window.I18N.ru, {
  cs_h: 'Нужен сайт, который <i>приводит клиентов?</i>',
  cs_p: 'Оставьте заявку — пришлём расчёт и примеры работ в течение дня. Или напишите нам напрямую, как вам удобнее.',
  cs_write: 'Написать', cs_phone: 'Телефон', fm_need: 'Что нужно сделать',
  fm_opts: ['Лендинг / визитка', 'Сайт компании', 'Интернет-магазин', 'Telegram-бот', 'Доработать сайт', 'Другое']
});
Object.assign(window.I18N.uz, {
  cs_h: 'Mijoz olib keladigan <i>sayt kerakmi?</i>',
  cs_p: 'Ariza qoldiring — bir kun ichida hisob-kitob va ish namunalarini yuboramiz. Yoki o‘zingizga qulay usulda to‘g‘ridan-to‘g‘ri yozing.',
  cs_write: 'Yozish', cs_phone: 'Telefon', fm_need: 'Nima qilish kerak',
  fm_opts: ['Landing / vizitka', 'Kompaniya sayti', 'Internet-do‘kon', 'Telegram-bot', 'Saytni yaxshilash', 'Boshqa']
});
Object.assign(window.I18N.en, {
  cs_h: 'Need a website that <i>brings clients?</i>',
  cs_p: 'Leave a request and we’ll send a quote and examples of our work within a day. Or message us directly, whichever suits you.',
  cs_write: 'Message us', cs_phone: 'Phone', fm_need: 'What do you need',
  fm_opts: ['Landing / business card', 'Company website', 'Online store', 'Telegram bot', 'Improve my website', 'Something else']
});

/* Последние проекты */
Object.assign(window.I18N.ru, { works_hint: 'Сайты, которые мы запустили недавно. Откройте кейс — расскажем, что сделали и что это дало.' });
Object.assign(window.I18N.uz, { works_hint: 'Yaqinda ishga tushirgan saytlarimiz. Keysni oching — nima qilganimiz va qanday natija berganini aytib beramiz.' });
Object.assign(window.I18N.en, { works_hint: 'Websites we launched recently. Open a case to see what we did and what it changed.' });

/* SEO: заголовок и описание в поиске Google/Яндекс и в превью ссылки */
Object.assign(window.I18N.ru, {
  title: 'Создание сайтов в Ташкенте от 399 $ — студия Leadex',
  descr: 'Сайты под ключ для бизнеса в Ташкенте: лендинг от 399 $ за 7 дней, сайт компании, интернет-магазин с Click и Payme, Telegram-бот. RU, UZ, EN, заявки в Telegram.'
});
Object.assign(window.I18N.uz, {
  title: 'Toshkentda sayt yaratish 399 $ dan — Leadex studiyasi',
  descr: 'Toshkentda biznes uchun saytlar: 7 kunda 399 $ dan landing, kompaniya sayti, Click va Payme bilan internet-do‘kon, Telegram-bot. RU, UZ, EN, arizalar Telegramda.'
});
Object.assign(window.I18N.en, {
  title: 'Website development in Tashkent from $399 — Leadex studio',
  descr: 'Turnkey websites for businesses in Tashkent: a landing page from $399 in 7 days, company sites, online stores with Click and Payme, Telegram bots. RU, UZ, EN, leads in Telegram.'
});

/* Конструктор сайта (builder.html) */
Object.assign(window.I18N.ru, {
  bd_title: 'Конструктор сайта — соберите сайт и узнайте цену | Leadex',
  bd_descr: 'Выберите тип сайта, блоки, стиль и интеграции — сразу увидите, как будет выглядеть сайт и сколько он стоит. Студия Leadex, Ташкент.',
  bd_chip: 'Конструктор сайта', bd_h: 'Соберите свой <i>сайт.</i>',
  bd_p: 'Выберите тип, блоки, стиль и нужные функции — в превью сразу видно, как будет выглядеть сайт и сколько он стоит.',
  bd_cta: 'Собрать свой сайт', bd_parts_link: 'Собрать в конструкторе →',
  bd_steps: ['Тип сайта', 'Блоки', 'Стиль', 'Функции', 'Заявка'],
  bd_types: [
    ['Лендинг / визитка', 'Одна страница: кто вы, что предлагаете, кнопка заявки.', '7 дней'],
    ['Сайт компании', 'Несколько страниц: услуги, каталог с фильтрами, команда, вопросы.', '14 дней'],
    ['Интернет-магазин', 'Каталог, корзина, оплата картой и личный кабинет.', '30 дней']
  ],
  bd_blocks: { hero: 'Первый экран', about: 'О компании', services: 'Услуги и цены', catalog: 'Каталог товаров', gallery: 'Галерея работ', reviews: 'Отзывы', team: 'Команда', promo: 'Акции', faq: 'Вопросы и ответы', contacts: 'Контакты и карта' },
  bd_always: 'всегда', bd_land_max: 'В лендинге до 7 блоков. Нужно больше — выберите «Сайт компании».', bd_cat_need: 'в сайте компании и магазине',
  bd_color: 'Фирменный цвет', bd_colors: ['Красный', 'Синий', 'Зелёный', 'Фиолетовый', 'Оранжевый', 'Чёрный'],
  bd_theme: 'Фон', bd_themes: ['Светлый', 'Тёмный'], bd_font: 'Шрифт', bd_fonts: ['Строгий', 'Мягкий', 'Элегантный'],
  bd_groups: ['Продажи и оплата', 'Клиенты и доверие', 'Автоматизация'],
  bd_pay: 'Онлайн-оплата', bd_pay_sub: 'Первая система — 79 $, каждая следующая — 19 $',
  bd_x: {
    cart: ['Корзина', 'Покупатель собирает заказ из нескольких товаров'], cabinet: ['Личный кабинет покупателя', 'История заказов и повтор в один клик'],
    calc: ['Калькулятор стоимости', 'Клиент сам считает цену — до 5 параметров'], gmaps: ['Отзывы с Google и Яндекс', 'Подтягиваются на сайт автоматически'],
    maps: ['Карточка на картах', 'Google, Яндекс и 2GIS — все три'], insta: ['Лента Instagram', 'Свежие посты прямо на сайте'],
    bot: ['Telegram-бот (мини-приложение)', 'Заявки 24/7, каталог, рассылки'], ai: ['ИИ-консультант', 'Отвечает клиентам как менеджер; оплата ИИ — отдельно'],
    crm: ['CRM: amoCRM или Bitrix24', 'Заявки с сайта сразу в CRM'], sms: ['SMS-уведомления', 'Клиенту приходит SMS о заказе'], onec: ['1С / МойСклад', 'Товары, цены и остатки обновляются сами']
  },
  bd_inc: 'входит', bd_from: 'от ',
  bd_total: 'Примерная стоимость', bd_days: (n) => `Срок — ${n} дней`, bd_disc: (x) => `Сразу 100% — скидка 5%: ${x} $`,
  bd_better: (plan, price, save) => `В тарифе ${plan} всё это выйдет ${price} $ — дешевле на ${save} $`, bd_switch: (plan) => `Перейти на ${plan}`,
  bd_vip: 'В тарифе VIP за 3199 $ всё это уже есть — плюс гарантия заявок и 3 месяца правок.',
  bd_note: 'Цена ориентировочная: точную назовём после короткого брифа. Бесплатно в любом варианте — онлайн-чат, заявки в Google Таблицу, третий язык и помощь с доменом.',
  bd_under: 'Работает в фоне:', bd_prev: '← Назад', bd_next: 'Далее →', bd_desk: 'Компьютер', bd_phone: 'Телефон',
  bd_send_h: 'Почти готово', bd_send_p: 'Оставьте контакты — пришлём точный расчёт и похожие работы в течение дня.',
  bd_mk: { brand: 'Ваш бренд', hero: 'Ваш бизнес — онлайн', sub: 'Коротко о том, чем вы помогаете клиентам', btn: 'Оставить заявку', more: 'Подробнее', order: 'Заказать', cart: 'В корзину', send: 'Отправить', promo: '−20% на первый заказ', site: 'vashsayt.uz', calc: 'Рассчитать', insta: 'Мы в Instagram' }
});
Object.assign(window.I18N.uz, {
  bd_title: 'Sayt konstruktori — saytni yig‘ing va narxini biling | Leadex',
  bd_descr: 'Sayt turi, bloklar, uslub va integratsiyalarni tanlang — sayt qanday ko‘rinishi va qancha turishini darhol ko‘rasiz. Leadex studiyasi, Toshkent.',
  bd_chip: 'Sayt konstruktori', bd_h: 'O‘z <i>saytingizni yig‘ing.</i>',
  bd_p: 'Tur, bloklar, uslub va kerakli funksiyalarni tanlang — prevyuda sayt qanday ko‘rinishi va qancha turishi darhol ko‘rinadi.',
  bd_cta: 'O‘z saytingizni yig‘ing', bd_parts_link: 'Konstruktorda yig‘ish →',
  bd_steps: ['Sayt turi', 'Bloklar', 'Uslub', 'Funksiyalar', 'Ariza'],
  bd_types: [
    ['Landing / vizitka', 'Bitta sahifa: kimsiz, nima taklif qilasiz, ariza tugmasi.', '7 kun'],
    ['Kompaniya sayti', 'Bir nechta sahifa: xizmatlar, filtrli katalog, jamoa, savollar.', '14 kun'],
    ['Internet-do‘kon', 'Katalog, savat, karta orqali to‘lov va shaxsiy kabinet.', '30 kun']
  ],
  bd_blocks: { hero: 'Birinchi ekran', about: 'Kompaniya haqida', services: 'Xizmatlar va narxlar', catalog: 'Mahsulotlar katalogi', gallery: 'Ishlar galereyasi', reviews: 'Sharhlar', team: 'Jamoa', promo: 'Aksiyalar', faq: 'Savol-javoblar', contacts: 'Kontaktlar va xarita' },
  bd_always: 'doim', bd_land_max: 'Landingda 7 tagacha blok. Ko‘proq kerak bo‘lsa — «Kompaniya sayti»ni tanlang.', bd_cat_need: 'kompaniya sayti va do‘konda',
  bd_color: 'Brend rangi', bd_colors: ['Qizil', 'Ko‘k', 'Yashil', 'Binafsha', 'To‘q sariq', 'Qora'],
  bd_theme: 'Fon', bd_themes: ['Yorug‘', 'To‘q'], bd_font: 'Shrift', bd_fonts: ['Qat’iy', 'Yumshoq', 'Nafis'],
  bd_groups: ['Savdo va to‘lov', 'Mijozlar va ishonch', 'Avtomatlashtirish'],
  bd_pay: 'Onlayn to‘lov', bd_pay_sub: 'Birinchi tizim — 79 $, har bir keyingisi — 19 $',
  bd_x: {
    cart: ['Savat', 'Xaridor bir nechta mahsulotdan buyurtma yig‘adi'], cabinet: ['Xaridor shaxsiy kabineti', 'Buyurtmalar tarixi va bir bosishda takrorlash'],
    calc: ['Narx kalkulyatori', 'Mijoz narxni o‘zi hisoblaydi — 5 tagacha parametr'], gmaps: ['Google va Yandex sharhlari', 'Saytga avtomatik chiqadi'],
    maps: ['Xaritalarda kartochka', 'Google, Yandex va 2GIS — uchalasi'], insta: ['Instagram lentasi', 'Yangi postlar to‘g‘ridan-to‘g‘ri saytda'],
    bot: ['Telegram-bot (mini-ilova)', 'Arizalar 24/7, katalog, xabarnomalar'], ai: ['SI-maslahatchi', 'Mijozlarga menejer kabi javob beradi; SI to‘lovi alohida'],
    crm: ['CRM: amoCRM yoki Bitrix24', 'Saytdan arizalar darhol CRMga'], sms: ['SMS-xabarnomalar', 'Mijozga buyurtma haqida SMS keladi'], onec: ['1C / MoySklad', 'Mahsulotlar, narxlar va qoldiqlar o‘zi yangilanadi']
  },
  bd_inc: 'kiradi', bd_from: '',
  bd_total: 'Taxminiy narx', bd_days: (n) => `Muddat — ${n} kun`, bd_disc: (x) => `Darhol 100% — 5% chegirma: ${x} $`,
  bd_better: (plan, price, save) => `${plan} tarifida bularning hammasi ${price} $ — ${save} $ arzonroq`, bd_switch: (plan) => `${plan}ga o‘tish`,
  bd_vip: '3199 $ lik VIP tarifida bularning hammasi bor — ustiga arizalar kafolati va 3 oy tuzatishlar.',
  bd_note: 'Narx taxminiy: aniq narxni qisqa brifdan keyin aytamiz. Har qanday variantda bepul — onlayn-chat, arizalar Google Jadvalga, uchinchi til va domen bo‘yicha yordam.',
  bd_under: 'Fonda ishlaydi:', bd_prev: '← Orqaga', bd_next: 'Keyingi →', bd_desk: 'Kompyuter', bd_phone: 'Telefon',
  bd_send_h: 'Deyarli tayyor', bd_send_p: 'Kontaktlaringizni qoldiring — bir kun ichida aniq hisob-kitob va o‘xshash ishlarni yuboramiz.',
  bd_mk: { brand: 'Sizning brend', hero: 'Biznesingiz — onlayn', sub: 'Mijozlarga qanday yordam berishingiz haqida qisqacha', btn: 'Ariza qoldirish', more: 'Batafsil', order: 'Buyurtma', cart: 'Savatga', send: 'Yuborish', promo: 'Birinchi buyurtmaga −20%', site: 'saytingiz.uz', calc: 'Hisoblash', insta: 'Biz Instagramda' }
});
Object.assign(window.I18N.en, {
  bd_title: 'Website builder — put your site together and see the price | Leadex',
  bd_descr: 'Pick a site type, sections, style and integrations — see right away what your website will look like and what it costs. Leadex studio, Tashkent.',
  bd_chip: 'Website builder', bd_h: 'Build your <i>website.</i>',
  bd_p: 'Pick the type, sections, style and features you need — the preview shows right away what your site will look like and what it costs.',
  bd_cta: 'Build your website', bd_parts_link: 'Put it together in the builder →',
  bd_steps: ['Site type', 'Sections', 'Style', 'Features', 'Request'],
  bd_types: [
    ['Landing / business card', 'One page: who you are, what you offer, a request button.', '7 days'],
    ['Company website', 'Several pages: services, a catalog with filters, team, FAQ.', '14 days'],
    ['Online store', 'Catalog, cart, card payments and a customer account.', '30 days']
  ],
  bd_blocks: { hero: 'Hero screen', about: 'About us', services: 'Services and prices', catalog: 'Product catalog', gallery: 'Work gallery', reviews: 'Reviews', team: 'Team', promo: 'Offers', faq: 'FAQ', contacts: 'Contacts and map' },
  bd_always: 'always', bd_land_max: 'A landing page has up to 7 sections. Need more? Choose “Company website”.', bd_cat_need: 'in company sites and stores',
  bd_color: 'Brand color', bd_colors: ['Red', 'Blue', 'Green', 'Violet', 'Orange', 'Black'],
  bd_theme: 'Background', bd_themes: ['Light', 'Dark'], bd_font: 'Font', bd_fonts: ['Strict', 'Soft', 'Elegant'],
  bd_groups: ['Sales and payments', 'Clients and trust', 'Automation'],
  bd_pay: 'Online payments', bd_pay_sub: 'First system — $79, each next one — $19',
  bd_x: {
    cart: ['Cart', 'Customers order several products at once'], cabinet: ['Customer account', 'Order history and one-click reorder'],
    calc: ['Price calculator', 'Clients work out the price themselves — up to 5 options'], gmaps: ['Google and Yandex reviews', 'Pulled onto the site automatically'],
    maps: ['Map listings', 'Google, Yandex and 2GIS — all three'], insta: ['Instagram feed', 'Fresh posts right on the site'],
    bot: ['Telegram bot (mini app)', 'Requests 24/7, catalog, broadcasts'], ai: ['AI consultant', 'Answers clients like a manager; AI usage billed separately'],
    crm: ['CRM: amoCRM or Bitrix24', 'Website requests go straight to the CRM'], sms: ['SMS notifications', 'Customers get an SMS about their order'], onec: ['1C / MoySklad', 'Products, prices and stock update by themselves']
  },
  bd_inc: 'included', bd_from: 'from ',
  bd_total: 'Estimated price', bd_days: (n) => `Timeline — ${n} days`, bd_disc: (x) => `Pay 100% upfront — 5% off: $${x}`,
  bd_better: (plan, price, save) => `With the ${plan} plan all of this costs $${price} — $${save} less`, bd_switch: (plan) => `Switch to ${plan}`,
  bd_vip: 'The VIP plan for $3199 already includes all of this — plus a leads guarantee and 3 months of revisions.',
  bd_note: 'This is an estimate: we’ll give the exact price after a short brief. Free with any option — online chat, requests to Google Sheets, a third language and help with the domain.',
  bd_under: 'Works in the background:', bd_prev: '← Back', bd_next: 'Next →', bd_desk: 'Desktop', bd_phone: 'Phone',
  bd_send_h: 'Almost done', bd_send_p: 'Leave your contacts and we’ll send an exact quote and similar projects within a day.',
  bd_mk: { brand: 'Your brand', hero: 'Your business, online', sub: 'A short line on how you help your clients', btn: 'Leave a request', more: 'Learn more', order: 'Order', cart: 'Add to cart', send: 'Send', promo: '−20% on your first order', site: 'yoursite.uz', calc: 'Calculate', insta: 'Follow us on Instagram' }
});

// ===== Правки 21.12.2026 (задача №142): накладываются поверх текстов выше =====
(function () {
  const I = window.I18N;
  const put = (l, o) => Object.assign(I[l], o);
  put('ru', {
    v_lead: 'Эксперты по лидам и воронкам. Каждая заявка приходит в Telegram.',
    works_hint: 'Сайты, которые мы запустили недавно. Откройте кейс, покажем, что сделали.',
    pj_open: 'Открыть сайт',
    types_p: 'Выберите тип сайта и посмотрите пример из наших работ.', types_case: 'Смотреть кейс',
    marquee: ['Сайты', 'Telegram-боты', 'CRM', 'ИИ-помощники', 'Онлайн-оплата', 'Каталоги', 'Заявки в Telegram', 'Карты и отзывы'],
    v_glue_chip: 'Бонусы', v_glue: '8 бонусов <i>бесплатно.</i>', v_glue_p: 'Входят в любой тариф, без доплат и скрытых условий.',
    lf_ex: 'Пример',
    save: (s) => `На ${s} $ дешевле, чем по частям`, recommend: 'Оптимальный',
    cta_btn: 'Узнать цену', c_cta_sub: 'Ответьте на 4 вопроса, пришлём цену в Telegram',
    foot_h: 'Обсудим ваш <i>сайт?</i>', foot_p: 'Напишите нам в Telegram, ответим в течение дня.', foot_btn: 'Написать в Telegram',
    foot_ch: 'Telegram-канал', foot_city: 'Ташкент'
  });
  put('uz', {
    v_lead: 'Lidlar va voronkalar bo‘yicha ekspertlar. Har bir ariza Telegramga keladi.',
    works_hint: 'Yaqinda ishga tushirgan saytlarimiz. Keysni oching, nima qilganimizni ko‘rsatamiz.',
    pj_open: 'Saytni ochish',
    types_p: 'Sayt turini tanlang va ishlarimizdan namuna ko‘ring.', types_case: 'Keysni ko‘rish',
    marquee: ['Saytlar', 'Telegram-botlar', 'CRM', 'AI-yordamchilar', 'Onlayn-to‘lov', 'Kataloglar', 'Arizalar Telegramda', 'Xaritalar va sharhlar'],
    v_glue_chip: 'Bonuslar', v_glue: '8 ta bonus <i>bepul.</i>', v_glue_p: 'Har qanday tarifga kiradi, qo‘shimcha to‘lov va yashirin shartlarsiz.',
    lf_ex: 'Namuna',
    save: (s) => `Alohida olgandan ${s} $ arzon`, recommend: 'Optimal',
    cta_btn: 'Narxni bilish', c_cta_sub: '4 savolga javob bering, narxni Telegramga yuboramiz',
    foot_h: 'Saytingizni <i>muhokama qilamizmi?</i>', foot_p: 'Telegramga yozing, bir kun ichida javob beramiz.', foot_btn: 'Telegramga yozish',
    foot_ch: 'Telegram-kanal', foot_city: 'Toshkent'
  });
  put('en', {
    v_lead: 'Experts in leads and funnels. Every lead goes straight to Telegram.',
    works_hint: 'Websites we launched recently. Open a case to see what we did.',
    pj_open: 'Open the site',
    types_p: 'Pick a type of site and see an example from our work.', types_case: 'View the case',
    marquee: ['Websites', 'Telegram bots', 'CRM', 'AI assistants', 'Online payments', 'Catalogs', 'Leads in Telegram', 'Maps and reviews'],
    v_glue_chip: 'Bonuses', v_glue: '8 bonuses for <i>free.</i>', v_glue_p: 'Included in every plan, no extra fees or hidden terms.',
    lf_ex: 'Example',
    save: (s) => `$${s} less than buying separately`, recommend: 'Best fit',
    cta_btn: 'Get a price', c_cta_sub: 'Answer 4 questions and we’ll send a price in Telegram',
    foot_h: 'Let’s talk about <i>your website.</i>', foot_p: 'Message us on Telegram, we reply within a day.', foot_btn: 'Message on Telegram',
    foot_ch: 'Telegram channel', foot_city: 'Tashkent'
  });
I.ru.trust[1] = ['до 3', '', 'языков на сайте']; I.uz.trust[1] = ['3 tagacha', '', 'til bitta saytda']; I.en.trust[1] = ['up to 3', '', 'languages per site'];
  I.ru.ab[3][1] = 'Русский, узбекский и английский, если они вам нужны.';
  I.uz.ab[3][1] = 'Rus, o‘zbek va ingliz tillari, agar sizga kerak bo‘lsa.';
  I.en.ab[3][1] = 'Russian, Uzbek and English, if you need them.';
  I.ru.gains[0][1] = 'Клиент видит услуги и цены и сразу пишет вам, без звонков и ожидания.';
  I.uz.gains[0][1] = 'Mijoz xizmat va narxlarni ko‘radi va qo‘ng‘iroqsiz, kutmasdan darhol yozadi.';
  I.en.gains[0][1] = 'Clients see your services and prices and message you right away, no calls or waiting.';
  const vip = { ru: 'доработка, если нет заявок', uz: 'ariza bo‘lmasa, bepul yaxshilaymiz', en: 'free rework if no leads come' };
  const row = { ru: 'Доработаем бесплатно, если нет заявок', uz: 'Ariza bo‘lmasa, bepul yaxshilaymiz', en: 'Free rework if no leads come' };
  for (const l of ['ru', 'uz', 'en']) {
    const d = I[l];
    d.plans.forEach((p) => { p.hot = p.name === 'Gold'; if (p.name === 'VIP') p.badge = vip[l]; });
    const g = d.cmp[2].rows; g[g.length - 1][0] = row[l];
    d.conn = d.conn.filter((x) => x !== 'iiko');
    d.dm.url = ['lesyacolor.me', 'Aroma-Team', 'psshop.uz', d.dm.url[3]];
  }
})();

// ===== Правки, круг 2 (21.12.2026, задача №143): накладываются поверх текстов выше =====
(function () {
  const I = window.I18N;
  const put = (l, o) => Object.assign(I[l], o);
  put('ru', {
    v_h1: 'Делаем сайты и автоматизируем <i>бизнесы Ташкента.</i>',
    fm_e_name: 'Напишите имя', fm_e_phone: 'Напишите телефон', fm_e_contact: 'Напишите телефон или Telegram',
    bd_mode: (n) => `Считаем по тарифу ${n}.`, bd_mode_b: 'Собрать по частям',
    bd_types: [['Лендинг / визитка', 'Одна страница: кто вы, что предлагаете, кнопка заявки.', '7 дней'], ['Сайт компании', 'Несколько страниц: услуги, каталог с фильтрами, команда, вопросы.', '14 дней'], ['Интернет-магазин', 'Каталог товаров, акции, отзывы. Корзина и оплата на шаге «Функции».', '30 дней']],
    bd_pay_one: 'Одна система входит в цену, каждая следующая — {n}', bd_pay_all: 'Все три системы входят в цену',
    types_p: 'Выберите тип сайта и посмотрите, как он выглядит.', nm_lead: 'лиды', nm_ex: 'эксперты',
    fn: { src: ['Instagram', 'Google', 'Telegram'], url: 'ваш-сайт.uz', site: 'Ваш сайт', btn: 'Оставить заявку', lead: 'Новая заявка', who: 'Азиз, +998 90 *** ** 12', out: ['Telegram', 'Таблица', 'CRM'], cap: 'Сайт + автоматизация заявок' },
    works_h: 'Наши <span class="o">последние</span> <i>проекты</i>',
    gains_chip: 'Что получит ваш бизнес', gains_h: 'Зачем бизнесу <i>сайт?</i>',
    ind_h: 'Делаем сайты для любого <i>бизнеса.</i>',
    v_glue: '8 бонусов от <i>LEADEX</i>',
    af_h: '<i>Авто</i>воронка', af_p: 'Заявки не нужно обрабатывать вручную. Сайт сам отправляет каждую в Telegram и записывает в Google Таблицу.',
    prices_title: 'Тарифы', prices_lead: 'Есть два варианта. Выберите свой.',
    extras_title: 'Дополнительные функции для сайта',
    plan_tip: (n) => `На ${n} $ выгоднее, чем по частям`, plan_tip_vip: (n) => `В подарок ИИ-агент на ${n} $`,
    vs: { ask: 'Какой сайт нужен?', kinds: ['Лендинг', 'Сайт компании', 'Интернет-магазин'], or: 'или', best: 'Выгоднее', n: 'Вариант',
      a: 'Готовый тариф', a_p: 'Функции уже внутри, доплачивать не нужно.', b: 'Собрать по частям', b_p: 'Каждую функцию выбираете и оплачиваете отдельно.',
      gift: 'в подарок', total: 'Итого', diff: (n) => `Экономия ${n} $`, over: (n) => `Дороже на ${n} $`, a_b: (n) => `Выбрать ${n}`, b_b: 'Собрать самому',
      f: { maps: 'Карточка на картах', gmaps: 'Отзывы с карт', insta: 'Лента Instagram', m3: 'Карты, отзывы, Instagram', pay: 'Онлайн-оплата', crm: 'CRM', sms: 'SMS клиентам', calc: 'Калькулятор', shop: 'Корзина и 3 системы оплаты', cabinet: 'Личный кабинет', bot: 'Telegram-бот', c3: 'CRM, SMS, калькулятор' } },
    pay_q: 'Как будете платить?', pay_full: 'Сразу 100%', pay_full_s: 'скидка 5%', pay_split: 'Частями 50 / 50', pay_split_s: 'без скидки',
    plan_more: 'Что входит', prices_note: 'Цены в долларах · оплата в сумах по курсу ЦБ',
    steps_title: 'Этапы нашей <i>совместной работы</i>',
    steps: [['Знакомство', 'Рассказываете о бизнесе, подбираем тариф.', 'Цену и срок'], ['Бриф', 'Вместе решаем, что будет на сайте.', 'План сайта'], ['Договор и оплата', '100% со скидкой 5% или 50 / 50.', 'Фиксированную цену'], ['Разработка', 'Делаем сайт за 7, 14 или 30 дней.', 'Готовый сайт'], ['Правки', 'Дорабатываем по вашим замечаниям.', 'Сайт, как вы хотели'], ['Запуск', 'Подключаем домен и заявки в Telegram.', '1 год гарантии']],
    cs_h: 'Оставьте заявку, <i>обсудим ваш сайт</i>',
    mk: { land: ['Студия красоты', 'Запишитесь онлайн', 'Записаться'], cat: ['Мебель на заказ', 'Каталог', 'Кухни', 'Шкафы', 'Диваны'], shop: ['Магазин', 'В корзину', 'Оплатить'] }
  });
  put('uz', {
    v_h1: 'Sayt yaratamiz va Toshkent biznesini <i>avtomatlashtiramiz.</i>',
    fm_e_name: 'Ismingizni yozing', fm_e_phone: 'Telefoningizni yozing', fm_e_contact: 'Telefon yoki Telegramni yozing',
    bd_mode: (n) => `${n} tarifi bo‘yicha hisoblanmoqda.`, bd_mode_b: 'Qismlab yig‘ish',
    bd_types: [['Landing / vizitka', 'Bitta sahifa: kimsiz, nima taklif qilasiz, ariza tugmasi.', '7 kun'], ['Kompaniya sayti', 'Bir nechta sahifa: xizmatlar, filtrli katalog, jamoa, savollar.', '14 kun'], ['Internet-do‘kon', 'Mahsulotlar katalogi, aksiyalar, sharhlar. Savat va to‘lov «Funksiyalar» bosqichida.', '30 kun']],
    bd_pay_one: 'Bitta tizim narxga kiradi, har bir keyingisi — {n}', bd_pay_all: 'Uchala tizim ham narxga kiradi',
    types_p: 'Sayt turini tanlang va qanday ko‘rinishini ko‘ring.', nm_lead: 'lidlar', nm_ex: 'ekspertlar',
    fn: { src: ['Instagram', 'Google', 'Telegram'], url: 'saytingiz.uz', site: 'Saytingiz', btn: 'Ariza qoldirish', lead: 'Yangi ariza', who: 'Aziz, +998 90 *** ** 12', out: ['Telegram', 'Jadval', 'CRM'], cap: 'Sayt + arizalarni avtomatlashtirish' },
    works_h: '<span class="o">So‘nggi</span> <i>loyihalarimiz</i>',
    gains_chip: 'Biznesingiz nimaga ega bo‘ladi', gains_h: 'Biznesga sayt <i>nega kerak?</i>',
    ind_h: 'Har qanday <i>biznes</i> uchun sayt qilamiz.',
    v_glue: '<i>LEADEX</i>dan 8 ta bonus',
    af_h: '<i>Avto</i>voronka', af_p: 'Arizalarni qo‘lda ishlash shart emas. Sayt har birini o‘zi Telegramga yuboradi va Google Jadvalga yozadi.',
    prices_title: 'Tariflar', prices_lead: 'Ikki variant bor. O‘zingiznikini tanlang.',
    extras_title: 'Sayt uchun qo‘shimcha funksiyalar',
    plan_tip: (n) => `Qismlab olgandan ${n} $ arzon`, plan_tip_vip: (n) => `${n} $lik AI-agent sovg‘a`,
    vs: { ask: 'Qanday sayt kerak?', kinds: ['Lending', 'Kompaniya sayti', 'Internet-do‘kon'], or: 'yoki', best: 'Foydaliroq', n: 'Variant',
      a: 'Tayyor tarif', a_p: 'Funksiyalar ichida, qo‘shimcha to‘lov yo‘q.', b: 'Qismlab yig‘ish', b_p: 'Har bir funksiyani alohida tanlab, alohida to‘laysiz.',
      gift: 'sovg‘a', total: 'Jami', diff: (n) => `${n} $ tejaysiz`, over: (n) => `${n} $ qimmatroq`, a_b: (n) => `${n}ni tanlash`, b_b: 'O‘zim yig‘aman',
      f: { maps: 'Xaritalardagi kartochka', gmaps: 'Xaritadagi sharhlar', insta: 'Instagram lentasi', m3: 'Xarita, sharhlar, Instagram', pay: 'Onlayn to‘lov', crm: 'CRM', sms: 'Mijozlarga SMS', calc: 'Kalkulyator', shop: 'Savat va 3 ta to‘lov tizimi', cabinet: 'Shaxsiy kabinet', bot: 'Telegram-bot', c3: 'CRM, SMS, kalkulyator' } },
    pay_q: 'Qanday to‘laysiz?', pay_full: 'Birdaniga 100%', pay_full_s: '5% chegirma', pay_split: 'Bo‘lib 50 / 50', pay_split_s: 'chegirmasiz',
    plan_more: 'Nimalar kiradi', prices_note: 'Narxlar dollarda · to‘lov so‘mda, MB kursi bo‘yicha',
    steps_title: 'Birgalikdagi <i>ishimiz bosqichlari</i>',
    steps: [['Tanishuv', 'Biznesingiz haqida aytasiz, tarif tanlaymiz.', 'Narx va muddat'], ['Brif', 'Saytda nima bo‘lishini birga hal qilamiz.', 'Sayt rejasi'], ['Shartnoma va to‘lov', '100% 5% chegirma bilan yoki 50 / 50.', 'Qat’iy narx'], ['Ishlab chiqish', 'Saytni 7, 14 yoki 30 kunda qilamiz.', 'Tayyor sayt'], ['Tuzatishlar', 'Izohlaringiz bo‘yicha qayta ishlaymiz.', 'Siz xohlagan sayt'], ['Ishga tushirish', 'Domen va Telegramga arizalarni ulaymiz.', '1 yil kafolat']],
    cs_h: 'Ariza qoldiring, <i>saytingizni muhokama qilamiz</i>',
    mk: { land: ['Go‘zallik studiyasi', 'Onlayn yoziling', 'Yozilish'], cat: ['Buyurtma mebel', 'Katalog', 'Oshxona', 'Shkaf', 'Divan'], shop: ['Do‘kon', 'Savatga', 'To‘lash'] }
  });
  put('en', {
    v_h1: 'We build websites and automate <i>Tashkent businesses.</i>',
    fm_e_name: 'Enter your name', fm_e_phone: 'Enter your phone number', fm_e_contact: 'Enter a phone number or Telegram',
    bd_mode: (n) => `Priced on the ${n} plan.`, bd_mode_b: 'Go piece by piece',
    bd_types: [['Landing / business card', 'One page: who you are, what you offer, a request button.', '7 days'], ['Company website', 'Several pages: services, a catalog with filters, team, FAQ.', '14 days'], ['Online store', 'Product catalog, offers, reviews. Cart and payments are in the “Features” step.', '30 days']],
    bd_pay_one: 'One system is included, each next one is {n}', bd_pay_all: 'All three systems are included',
    types_p: 'Pick a type of site and see what it looks like.', nm_lead: 'leads', nm_ex: 'experts',
    fn: { src: ['Instagram', 'Google', 'Telegram'], url: 'your-site.uz', site: 'Your website', btn: 'Leave a request', lead: 'New lead', who: 'Aziz, +998 90 *** ** 12', out: ['Telegram', 'Sheet', 'CRM'], cap: 'Website + automated leads' },
    works_h: 'Our <span class="o">latest</span> <i>projects</i>',
    gains_chip: 'What your business gets', gains_h: 'Why does a business need <i>a website?</i>',
    ind_h: 'We build websites for any <i>business.</i>',
    v_glue: '8 bonuses from <i>LEADEX</i>',
    af_h: '<i>Auto</i>-funnel', af_p: 'No need to handle leads by hand. The site sends each one to Telegram and logs it in Google Sheets automatically.',
    prices_title: 'Pricing', prices_lead: 'You have two options. Pick yours.',
    extras_title: 'Extra features for your site',
    plan_tip: (n) => `$${n} cheaper than piece by piece`, plan_tip_vip: (n) => `AI agent worth $${n} for free`,
    vs: { ask: 'What site do you need?', kinds: ['Landing page', 'Company site', 'Online store'], or: 'or', best: 'Better value', n: 'Option',
      a: 'Ready-made plan', a_p: 'Features are already inside, nothing to add.', b: 'Piece by piece', b_p: 'You pick and pay for every feature separately.',
      gift: 'free', total: 'Total', diff: (n) => `You save $${n}`, over: (n) => `$${n} more`, a_b: (n) => `Choose ${n}`, b_b: 'Build it myself',
      f: { maps: 'Map listings', gmaps: 'Map reviews', insta: 'Instagram feed', m3: 'Maps, reviews, Instagram', pay: 'Online payment', crm: 'CRM', sms: 'Customer SMS', calc: 'Calculator', shop: 'Cart and 3 payment systems', cabinet: 'Customer account', bot: 'Telegram bot', c3: 'CRM, SMS, calculator' } },
    pay_q: 'How will you pay?', pay_full: 'Pay 100% upfront', pay_full_s: '5% off', pay_split: 'Split 50 / 50', pay_split_s: 'no discount',
    plan_more: 'What’s included', prices_note: 'Prices in US dollars · paid in UZS at the Central Bank rate',
    steps_title: 'How we <i>work together</i>',
    steps: [['Intro', 'You tell us about your business, we pick a plan.', 'A price and timeline'], ['Brief', 'We decide together what goes on the site.', 'A site plan'], ['Contract and payment', '100% with 5% off, or 50 / 50.', 'A fixed price'], ['Development', 'We build the site in 7, 14 or 30 days.', 'A finished site'], ['Revisions', 'We refine it based on your feedback.', 'The site you wanted'], ['Launch', 'We connect the domain and leads to Telegram.', 'A 1-year guarantee']],
    cs_h: 'Leave a request, <i>let’s talk about your site</i>',
    mk: { land: ['Beauty studio', 'Book online', 'Book now'], cat: ['Custom furniture', 'Catalog', 'Kitchens', 'Wardrobes', 'Sofas'], shop: ['Store', 'Add to cart', 'Pay'] }
  });
  for (const l of ['ru', 'uz', 'en']) I[l].dm.url = ['vash-salon.uz', 'vash-katalog.uz', 'vash-magazin.uz', I[l].dm.url[3]];
})();
