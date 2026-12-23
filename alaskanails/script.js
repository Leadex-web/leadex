const TELEGRAM = 'Pyaniy_mir';

// Русский берётся прямо из index.html, здесь только переводы и служебные строки.
const T = {
  ru: { title: 'ALASKAnails: маникюр в Алмалыке', hello: 'Здравствуйте! Хочу записаться.', mService: 'Услуга', mWhen: 'Когда удобно', mColor: 'Цвет', mShape: 'Форма', mLength: 'Длина', l1: 'Короткие', l2: 'Средние', l3: 'Длинные', mName: 'Имя', mPhone: 'Номер', hello2: 'Здравствуйте! Хочу записаться.' },
  uz: {
    title: 'ALASKAnails: Olmaliqda manikyur', hello: 'Assalomu alaykum! Yozilmoqchiman.', mService: 'Xizmat', mWhen: 'Qulay vaqt',
    skip: 'Asosiy qismga o‘tish', draft: 'Qoralama. Punktirli joylar materiallarni kutmoqda.', menu: 'Menyu', language: 'Til',
    nServices: 'Xizmatlar', nWorks: 'Ishlar', nReviews: 'Sharhlar', nContacts: 'Aloqa',
    h1: 'Olmaliqda manikyur', lead: 'Sakkiz yillik tajriba, puxta ish va steril asboblar.', book: 'Telegram orqali yozilish', nailsAlt: 'Alyaska tog‘lari tasvirlangan beshta tirnoq',
    nServicesFull: 'Xizmatlar va narxlar', s1: 'Manikyur', s2: 'Qoplamali manikyur', s3: 'Tirnoq uzaytirish', s4: 'Tirnoq dizayni', price: 'narx',
    promo: 'Aksiyalar', promoTodo: 'Bu yerda aksiya bo‘ladi: shartlari va muddati', photo: 'ish fotosi', sample: 'namuna, foto emas', portrait: 'usta fotosi',
    master: 'Usta Anastasiya', masterText: 'Sakkiz yildan beri manikyur qilaman. Har bir mijozga alohida yondashaman.',
    f1: 'Sifat va puxtalik', f2: 'Sterillik va xavfsizlik', f3: 'Halol narxlar', review: 'Mijoz sharhi',
    bookTitle: 'Xizmatni tanlang va menga yozing', map: 'Olmaliq. Manzil aniqlangach, xarita qo‘shiladi',
    fService: 'Xizmat', fWhen: 'Sizga qachon qulay', fWhenEx: 'Masalan, juma kuni 15:00 dan keyin', send: 'Telegramni ochish', note: 'Xabar tayyor bo‘ladi, faqat yuborish qoladi.',
    tryTitle: 'Manikyurni sinab ko‘ring', tryText: 'Rang va shaklni tanlang, ular tirnoqlarda paydo bo‘ladi.', tryBook: 'Shu variant bilan yozilish', tryNote: 'Ekrandagi rang taxminiy, aniq rangni joyida tanlaymiz.', mColor: 'Rang',
    c1: 'To‘q ko‘k', c2: 'Po‘lat rang', c3: 'Muz rang', c4: 'Sutrang', c5: 'Nyud', c6: 'Olcha rang', tryOwn: 'O‘z qo‘lingizda sinab ko‘ring', tryPriv: 'O‘zingiz yubormaguningizcha foto telefoningizda qoladi.', tryFail: 'Yuklanmadi. Internetni tekshirib, yana urinib ko‘ring.', mLength: 'Uzunligi', l1: 'Kalta', l2: 'O‘rta', l3: 'Uzun', mName: 'Ism', mPhone: 'Raqam', mShape: 'Shakli', n1: 'Bodom', n2: 'Oval', n3: 'Kvadrat', n4: 'Yumshoq kvadrat', n5: 'Balerina', n6: 'Stilet', mSkin: 'Teri rangi', k1: 'Oq', k2: 'Bej', k3: 'Zaytun', k4: 'Bug‘doyrang', k5: 'To‘q',
    years: 'yillik tajriba', st1: 'Xizmat va rangni tanlang', st2: 'Tayyor xabarni yuboring', st3: 'Kun va vaqtni kelishamiz', msgTitle: 'Sizning xabaringiz', nShades: 'Ranglar', nMaster: 'Usta', faqTitle: 'Savol-javob', sum: 'so‘m', city: 'Olmaliq', up: 'Yuqoriga'
  },
  en: {
    title: 'ALASKAnails: manicure in Almalyk', hello: 'Hello! I would like to book.', mService: 'Service', mWhen: 'Preferred time',
    skip: 'Skip to content', draft: 'Draft. Dashed areas are waiting for materials.', menu: 'Menu', language: 'Language',
    nServices: 'Services', nWorks: 'Work', nReviews: 'Reviews', nContacts: 'Contacts',
    h1: 'Manicure in Almalyk', lead: 'Eight years of experience, careful work and sterile tools.', book: 'Book on Telegram', nailsAlt: 'Five nails painted with an Alaskan mountain landscape',
    nServicesFull: 'Services and prices', s1: 'Manicure', s2: 'Manicure with polish', s3: 'Nail extensions', s4: 'Nail design', price: 'price',
    promo: 'Offers', promoTodo: 'An offer will go here: terms and dates', photo: 'work photo', sample: 'sample, not a photo', portrait: 'photo of the nail artist',
    master: 'Anastasia, nail artist', masterText: 'I have been doing manicures for eight years, with a personal approach to every client.',
    f1: 'Quality and precision', f2: 'Sterile and safe', f3: 'Fair prices', review: 'Client review',
    bookTitle: 'Choose a service and message me', map: 'Almalyk. The map will be added with the address',
    fService: 'Service', fWhen: 'When suits you', fWhenEx: 'For example, Friday after 3 pm', send: 'Open Telegram', note: 'Your message will be ready, just press send.',
    tryTitle: 'Try your manicure', tryText: 'Choose a shade and a shape to see them on the nails.', tryBook: 'Book this look', tryNote: 'The colour on screen is approximate, we will match the exact shade in person.', mColor: 'Colour',
    c1: 'Navy', c2: 'Steel blue', c3: 'Ice blue', c4: 'Milky white', c5: 'Nude', c6: 'Cherry', tryOwn: 'Try it on your hand', tryPriv: 'The photo stays on your phone until you send it.', tryFail: 'Could not load. Check your connection and try again.', mLength: 'Length', l1: 'Short', l2: 'Medium', l3: 'Long', mName: 'Name', mPhone: 'Phone', mShape: 'Shape', n1: 'Almond', n2: 'Oval', n3: 'Square', n4: 'Soft square', n5: 'Ballerina', n6: 'Stiletto', mSkin: 'Skin tone', k1: 'Fair', k2: 'Beige', k3: 'Olive', k4: 'Tan', k5: 'Deep',
    years: 'years of experience', st1: 'Choose a service and a colour', st2: 'Send the ready-made message', st3: 'We agree on a day and time', msgTitle: 'Your message', nShades: 'Colours', nMaster: 'Artist', faqTitle: 'Questions', sum: 'UZS', city: 'Almalyk', up: 'Back to top'
  }
};

for (const [l, t] of Object.entries({"ru":{"heroKicker":"Мастер Анастасия, Алмалык","heroH1":"Маникюр, к которому возвращаются","heroLead":"Призёр международного чемпионата: три кубка в июне 2024. Внимательно отношусь к каждой клиентке и делаю работу так, чтобы она носилась.","heroMore":"Смотреть работы","liveTitle":"Живые работы","liveText":"Настоящие фото из моего Telegram-канала, 2026 год. Без фильтров и чужих картинок.","liveMore":"Ещё работы в канале","proTitle":"Не только цвет","proText":"Слежу за архитектурой ногтя, укрепляю и исправляю сложные ногти. Честно скажу, какая длина и форма подойдут именно вам.","pro1":"Июнь 2024: три кубка на чемпионате по ногтевому искусству, призёр международного чемпионата","pro2":"Nail Forum 2023 и 2024: слежу за новыми техниками и материалами","pro3":"Февраль 2026: прошла курс по наращиванию","pro4":"Учу начинающих мастеров маникюру с нуля","pro5":"Внимательно отношусь к каждой клиентке: слушаю, советую, не тороплю","alt1191":"Чёрный ноготь с белой росписью","alt1133":"Нюдовый маникюр с сиреневым френчем и стразами","alt1153":"Жёлтый маникюр с цветочным рисунком","alt1127":"Розовый маникюр с абстрактным рисунком","alt1171":"Зелёный маникюр с рисунками","alt1150":"Нюдовый маникюр с красным френчем","alt1124":"Чёрное наращивание с серебряными линиями","alt1129":"Серебристая втирка","alt1157":"Нюдовый маникюр с блёстками","alt1186":"Чёрно-белый маникюр с рисунками","alt1163":"Лимонный маникюр","alt1193":"Белый маникюр с кружевным рисунком","alt1165":"Тёмный маникюр с эффектом кошачьего глаза","alt1109":"Розовое наращивание с перламутром","alt1189":"Педикюр с вишнёвым покрытием","alt639":"Педикюр с зелёным кошачьим глазом","alt1012":"Анастасия с кубками чемпионата, июнь 2024","cupAlt":"Анастасия с кубками чемпионата, июнь 2024","portraitTodo":"Здесь будет фото Анастасии (попросим у мастера)","careTitle":"Чисто и быстро","care1h":"Стерильность","care1":"Инструменты проходят обработку и стерилизацию после каждой клиентки. Чистый маникюр, залог качественного покрытия.","care2h":"Скорость","care2":"Начинаю вовремя и работаю без лишних пауз. Вы не теряете полдня, а покрытие при этом держится.","tryTitle2":"Цвет, форма и длина","tryText2":"Выберите оттенок, форму и длину: они появятся на ногтях. Чаще всего делаю квадрат и миндаль.","desTitle":"Какие дизайны делаю","desText":"Не можете выбрать? Загляните в мой канал с идеями дизайнов.","d1":"Ручная роспись","d2":"Мультяшки и аниме","d3":"Френч","d4":"Омбре","d5":"Блёстки","d6":"Втирка, кошачий глаз","d7":"Стемпинг","d8":"Слайдеры","d9":"Стразы и пирсинг","d10":"Сложная коррекция, до и после","priceTitle":"Прайс","priceNote":"Цены с 1 февраля 2026, в сумах.","gMani":"Маникюр","gExt":"Наращивание","gPedi":"Педикюр","gDes":"Дизайн","p1":"Комплекс, короткие","p2":"Комплекс, длинные","p3":"Маникюр без покрытия","p4":"Наращивание, короткие","p5":"Наращивание, длинные","p6":"Наращивание одного ногтя","p7":"Стопа и пальчики, с покрытием","p8":"Стопа и пальчики, без покрытия","p9":"Только пальчики, с покрытием","p10":"Только пальчики, без покрытия","p11":"Френч, омбре, блёстки, втирка (все ногти)","p12":"Стемпинг (все ногти)","p13":"Слайдеры (все ногти)","p14":"Стразы, пирсинг (за ноготь)","p15":"Рисунки, мультяшки (за ноготь)","from":"от","inSet":"В комплекс входит: укрепление базой или гелем, однотонное покрытие, простой дизайн на 1–2 пальцах. Если нужно: исправление архитектуры, подъём клюющих ногтей, ремонт трещин.","pediNote":"Педикюр у меня эстетический: красота ножек. Мозоли, бородавки и сильно вросшие ногти не беру, с ними лучше к подологу.","tgTitle":"Мой Telegram-канал","tgText":"Там каждый день появляется то, чего нет на сайте:","tg1":"свежие работы сразу после клиентки","tg2":"процесс работы и до/после","tg3":"педикюр","tg4":"свободные окошки для записи","tgBtn":"Открыть канал","revTitle":"Отзывы","revTodo":"Здесь будут отзывы клиенток (попросим скрины у мастера)","bookTitle2":"Запись","bookText2":"Заполните форму: сообщение с вашими данными откроется в Telegram, останется нажать «Отправить». Время подтвержу в ответ.","place":"Алмалык, Горгаз","fName":"Имя","fSurname":"Фамилия","fPhone":"Номер телефона","fProc":"Процедура","fTime":"Дата и время","fTimeEx":"Например, пятница после 15:00","o1":"Маникюр, комплекс","o2":"Маникюр без покрытия","o3":"Наращивание","o4":"Педикюр","o5":"Коррекция или ремонт","c1":"Молочный","c2":"Светлый нюд","c3":"Нюд","c4":"Пудровый","c5":"Розовый","c6":"Лавандовый","c7":"Сиреневый","c8":"Лимонный","c9":"Персиковый","c10":"Оранжевый","c11":"Красный","c12":"Вишнёвый","c13":"Шоколад","c14":"Серебро","c15":"Тёмно-синий","c16":"Чёрный","stat1":"кубка на чемпионате, июнь 2024","stat2":"Nail Forum: 2023 и 2024","stat3":"постов с работами в канале","stat4":"Алмалык, место приёма","stat4b":"Горгаз","bookBtn":"Записаться","tryNote2":"Выбранные цвет, форма и длина сами попадут в сообщение для записи. Точный оттенок подберём на месте.","nLive":"Работы","nPro":"Мастер","nPrice":"Прайс","nBook":"Запись","q0":"Как записаться?","a0":"Заполните форму внизу страницы и нажмите «Открыть Telegram»: сообщение уже будет написано. Время подтвержу в ответ.","q1":"Сколько держится покрытие?","a1":"Обычно две-три недели. Срок зависит от ногтей и от того, как вы за ними ухаживаете.","q2":"Инструменты стерильные?","a2":"Да. Стерильность и безопасность для меня обязательны.","q3":"Можно показать свой вариант дизайна?","a3":"Да, пришлите фото в Telegram. Обсудим, как сделать похоже именно на ваших ногтях.","q4":"Как перенести запись?","a4":"Напишите мне в Telegram, и подберём другое время. Чем раньше, тем проще."},"uz":{"heroKicker":"Usta Anastasiya, Olmaliq","heroH1":"Qaytib keladigan manikyur","heroLead":"Xalqaro chempionat sovrindori: 2024 yil iyunda uchta kubok. Har bir mijozga e’tibor bilan yondashaman va uzoq turadigan ish qilaman.","heroMore":"Ishlarni ko‘rish","liveTitle":"Jonli ishlar","liveText":"Telegram kanalimdagi haqiqiy fotolar, 2026 yil. Filtrlarsiz va begona rasmlarsiz.","liveMore":"Kanalda yana ishlar","proTitle":"Faqat rang emas","proText":"Tirnoq arxitekturasiga e’tibor beraman, mustahkamlayman va murakkab tirnoqlarni tuzataman. Sizga qaysi uzunlik va shakl mos kelishini halol aytaman.","pro1":"2024 yil iyun: tirnoq san’ati chempionatida uchta kubok, xalqaro chempionat sovrindori","pro2":"Nail Forum 2023 va 2024: yangi texnika va materiallarni kuzataman","pro3":"2026 yil fevral: tirnoq uzaytirish kursini tugatdim","pro4":"Boshlovchi ustalarni noldan o‘rgataman","pro5":"Har bir mijozga e’tibor beraman: tinglayman, maslahat beraman, shoshiltirmayman","alt1191":"Oq rasmli qora tirnoq","alt1133":"Siren frenchli va toshli nyud manikyur","alt1153":"Gul rasmli sariq manikyur","alt1127":"Abstrakt rasmli pushti manikyur","alt1171":"Rasmli yashil manikyur","alt1150":"Qizil frenchli nyud manikyur","alt1124":"Kumush chiziqli qora uzaytirish","alt1129":"Kumushrang ishqalama","alt1157":"Yaltiroqli nyud manikyur","alt1186":"Rasmli oq-qora manikyur","alt1163":"Limon rangli manikyur","alt1193":"To‘rsimon rasmli oq manikyur","alt1165":"Mushuk ko‘zi effektli to‘q manikyur","alt1109":"Sadafli pushti uzaytirish","alt1189":"Olcha rang qoplamali pedikyur","alt639":"Yashil mushuk ko‘zi qoplamali pedikyur","alt1012":"Anastasiya chempionat kuboklari bilan, 2024 yil iyun","cupAlt":"Anastasiya chempionat kuboklari bilan, 2024 yil iyun","portraitTodo":"Bu yerda Anastasiya fotosi bo‘ladi","careTitle":"Toza va tez","care1h":"Sterillik","care1":"Asboblar har bir mijozdan keyin tozalanadi va sterilizatsiya qilinadi. Toza manikyur sifatli qoplamaning garovi.","care2h":"Tezlik","care2":"O‘z vaqtida boshlayman va ortiqcha tanaffussiz ishlayman. Yarim kuningiz ketmaydi, qoplama esa uzoq turadi.","tryTitle2":"Rang, shakl va uzunlik","tryText2":"Rang, shakl va uzunlikni tanlang: ular tirnoqlarda paydo bo‘ladi. Ko‘pincha kvadrat va bodom shaklini qilaman.","desTitle":"Qanday dizaynlar qilaman","desText":"Tanlay olmayapsizmi? Dizayn g‘oyalari kanalimga qarang.","d1":"Qo‘lda rasm","d2":"Multfilm va anime","d3":"Frenç","d4":"Ombre","d5":"Yaltiroq","d6":"Ishqalama, mushuk ko‘zi","d7":"Stemping","d8":"Slayderlar","d9":"Strazlar va pirsing","d10":"Murakkab tuzatish, oldin va keyin","priceTitle":"Narxlar","priceNote":"Narxlar 2026 yil 1 fevraldan, so‘mda.","gMani":"Manikyur","gExt":"Uzaytirish","gPedi":"Pedikyur","gDes":"Dizayn","p1":"Kompleks, kalta","p2":"Kompleks, uzun","p3":"Qoplamasiz manikyur","p4":"Uzaytirish, kalta","p5":"Uzaytirish, uzun","p6":"Bitta tirnoqni uzaytirish","p7":"Oyoq va barmoqlar, qoplama bilan","p8":"Oyoq va barmoqlar, qoplamasiz","p9":"Faqat barmoqlar, qoplama bilan","p10":"Faqat barmoqlar, qoplamasiz","p11":"Frenç, ombre, yaltiroq, ishqalama (barcha tirnoq)","p12":"Stemping (barcha tirnoq)","p13":"Slayderlar (barcha tirnoq)","p14":"Strazlar, pirsing (bitta tirnoq)","p15":"Rasmlar, multfilmlar (bitta tirnoq)","from":"dan","inSet":"Kompleksga kiradi: baza yoki gel bilan mustahkamlash, bir rangli qoplama, 1–2 barmoqda oddiy dizayn. Kerak bo‘lsa: arxitekturani tuzatish, egilgan tirnoqlarni ko‘tarish, yoriqlarni ta’mirlash.","pediNote":"Mendagi pedikyur estetik: oyoqlar go‘zalligi uchun. Qadoq, so‘gal va kuchli o‘sib kirgan tirnoqlarni olmayman, ular bilan podologga borgan ma’qul.","tgTitle":"Telegram kanalim","tgText":"U yerda saytda yo‘q narsalar paydo bo‘ladi:","tg1":"mijozdan keyin yangi ishlar","tg2":"ish jarayoni va oldin/keyin","tg3":"pedikyur","tg4":"yozilish uchun bo‘sh vaqtlar","tgBtn":"Kanalni ochish","revTitle":"Sharhlar","revTodo":"Bu yerda mijozlar sharhlari bo‘ladi","bookTitle2":"Yozilish","bookText2":"Formani to‘ldiring: ma’lumotlaringiz bilan xabar Telegramda ochiladi, faqat «Yuborish»ni bosing. Vaqtni javobda tasdiqlayman.","place":"Olmaliq, Gorgaz","fName":"Ism","fSurname":"Familiya","fPhone":"Telefon raqami","fProc":"Muolaja","fTime":"Sana va vaqt","fTimeEx":"Masalan, juma 15:00 dan keyin","o1":"Manikyur, kompleks","o2":"Qoplamasiz manikyur","o3":"Uzaytirish","o4":"Pedikyur","o5":"Tuzatish yoki ta’mirlash","c1":"Sutrang","c2":"Och nyud","c3":"Nyud","c4":"Pudra","c5":"Pushti","c6":"Lavanda","c7":"Siren","c8":"Limon","c9":"Shaftoli","c10":"To‘q sariq","c11":"Qizil","c12":"Olcha rang","c13":"Shokolad","c14":"Kumush","c15":"To‘q ko‘k","c16":"Qora","stat1":"kubok chempionatda, 2024 iyun","stat2":"Nail Forum: 2023 va 2024","stat3":"kanalda ishlar bilan postlar","stat4":"Olmaliq, qabul joyi","stat4b":"Gorgaz","bookBtn":"Yozilish","tryNote2":"Tanlangan rang, shakl va uzunlik yozilish xabariga o‘zi tushadi. Aniq rangni joyida tanlaymiz.","nLive":"Ishlar","nPro":"Usta","nPrice":"Narxlar","nBook":"Yozilish","q0":"Qanday yozilish mumkin?","a0":"Sahifa pastidagi formani to‘ldiring va «Telegramni ochish»ni bosing: xabar tayyor bo‘ladi. Vaqtni javobda tasdiqlayman.","q1":"Qoplama qancha turadi?","a1":"Odatda ikki-uch hafta. Muddat tirnoqlaringizga va parvarishga bog‘liq.","q2":"Asboblar sterilmi?","a2":"Ha. Sterillik va xavfsizlik men uchun majburiy.","q3":"O‘z dizaynimni ko‘rsatsam bo‘ladimi?","a3":"Ha, Telegramga foto yuboring. Uni tirnoqlaringizda qanday qilishni kelishamiz.","q4":"Yozuvni qanday ko‘chirsa bo‘ladi?","a4":"Menga Telegramda yozing, boshqa vaqt tanlaymiz. Qancha erta yozsangiz, shuncha oson."},"en":{"heroKicker":"Anastasia, nail artist in Almalyk","heroH1":"Manicure you come back for","heroLead":"Prize winner at an international championship: three cups in June 2024. I give every client my full attention and make nails that last.","heroMore":"See my work","liveTitle":"Real work","liveText":"Real photos from my Telegram channel, 2026. No filters, no borrowed pictures.","liveMore":"More in my channel","proTitle":"More than colour","proText":"I look after the structure of the nail, strengthen and repair difficult nails, and tell you honestly which length and shape will suit you.","pro1":"June 2024: three cups at a nail art championship, prize winner at an international championship","pro2":"Nail Forum 2023 and 2024: I keep up with new techniques and materials","pro3":"February 2026: completed an extensions course","pro4":"I teach beginners manicure from scratch","pro5":"I give every client full attention: I listen, advise and never rush you","alt1191":"Black nail with white hand-painted art","alt1133":"Nude manicure with lilac French tips and gems","alt1153":"Yellow manicure with a floral design","alt1127":"Pink manicure with abstract art","alt1171":"Green manicure with drawings","alt1150":"Nude manicure with red French tips","alt1124":"Black extensions with silver lines","alt1129":"Silver chrome manicure","alt1157":"Nude manicure with glitter","alt1186":"Black and white manicure with drawings","alt1163":"Lemon yellow manicure","alt1193":"White manicure with a lace design","alt1165":"Dark cat-eye manicure","alt1109":"Pink pearl-effect extensions","alt1189":"Pedicure with cherry red polish","alt639":"Pedicure with green cat-eye polish","alt1012":"Anastasia with her championship cups, June 2024","cupAlt":"Anastasia with her championship cups, June 2024","portraitTodo":"A photo of Anastasia will go here","careTitle":"Clean and quick","care1h":"Sterile tools","care1":"Tools are cleaned and sterilised after every client. A clean manicure is the basis of a lasting coat.","care2h":"Speed","care2":"I start on time and work without needless breaks. You do not lose half a day, and the coat still lasts.","tryTitle2":"Colour, shape and length","tryText2":"Pick a shade, shape and length to see them on the nails. Square and almond are my most popular shapes.","desTitle":"Designs I do","desText":"Cannot decide? Have a look at my channel of design ideas.","d1":"Hand painting","d2":"Cartoons and anime","d3":"French","d4":"Ombre","d5":"Glitter","d6":"Chrome, cat eye","d7":"Stamping","d8":"Sliders","d9":"Rhinestones and piercing","d10":"Complex repair, before and after","priceTitle":"Prices","priceNote":"Prices from 1 February 2026, in UZS.","gMani":"Manicure","gExt":"Extensions","gPedi":"Pedicure","gDes":"Design","p1":"Full set, short","p2":"Full set, long","p3":"Manicure without polish","p4":"Extensions, short","p5":"Extensions, long","p6":"One nail extension","p7":"Feet and toes, with polish","p8":"Feet and toes, no polish","p9":"Toes only, with polish","p10":"Toes only, no polish","p11":"French, ombre, glitter, chrome (all nails)","p12":"Stamping (all nails)","p13":"Sliders (all nails)","p14":"Rhinestones, piercing (per nail)","p15":"Drawings, cartoons (per nail)","from":"from","inSet":"The full set includes strengthening with base or gel, a single colour, and a simple design on 1–2 nails. If needed: structure correction, lifting down-curving nails, crack repair.","pediNote":"My pedicure is aesthetic: it is about beautiful feet. I do not treat calluses, warts or badly ingrown nails, a podiatrist is the right person for those.","tgTitle":"My Telegram channel","tgText":"Things you will not find on this site:","tg1":"fresh work right after each client","tg2":"the process and before/after","tg3":"pedicure","tg4":"free booking slots","tgBtn":"Open the channel","revTitle":"Reviews","revTodo":"Client reviews will go here","bookTitle2":"Booking","bookText2":"Fill in the form: a message with your details opens in Telegram, just press Send. I will confirm the time in reply.","place":"Almalyk, Gorgaz","fName":"First name","fSurname":"Last name","fPhone":"Phone number","fProc":"Treatment","fTime":"Date and time","fTimeEx":"For example, Friday after 3 pm","o1":"Manicure, full set","o2":"Manicure without polish","o3":"Extensions","o4":"Pedicure","o5":"Repair or correction","c1":"Milky","c2":"Light nude","c3":"Nude","c4":"Powder pink","c5":"Pink","c6":"Lavender","c7":"Lilac","c8":"Lemon","c9":"Peach","c10":"Orange","c11":"Red","c12":"Cherry","c13":"Chocolate","c14":"Silver","c15":"Navy","c16":"Black","stat1":"championship cups, June 2024","stat2":"Nail Forum: 2023 and 2024","stat3":"posts with my work in the channel","stat4":"Almalyk, where I work","stat4b":"Gorgaz","bookBtn":"Book now","tryNote2":"Your colour, shape and length go straight into the booking message. We will match the exact shade in person.","nLive":"Work","nPro":"Artist","nPrice":"Prices","nBook":"Booking","q0":"How do I book?","a0":"Fill in the form at the bottom of the page and tap Open Telegram: the message will be ready. I will confirm the time in reply.","q1":"How long does the polish last?","a1":"Usually two to three weeks. It depends on your nails and how you care for them.","q2":"Are the tools sterile?","a2":"Yes. Sterility and safety are a must for me.","q3":"Can I bring my own design idea?","a3":"Yes, send a photo on Telegram. We will discuss how to make it work on your nails.","q4":"How do I move my appointment?","a4":"Message me on Telegram and we will find another time. The earlier, the easier."}})) Object.assign(T[l], t);
const all = s => [...document.querySelectorAll(s)];
const targets = [
  ['i18n', (el, v) => v === undefined ? el.textContent : (el.textContent = v)],
  ['i18nLabel', (el, v) => v === undefined ? el.getAttribute('aria-label') : el.setAttribute('aria-label', v)],
  ['i18nPlaceholder', (el, v) => v === undefined ? el.placeholder : (el.placeholder = v)],
  ['i18nAlt', (el, v) => v === undefined ? el.alt : (el.alt = v)]
];
const attr = k => '[data-' + k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()) + ']';

for (const [k, io] of targets) for (const el of all(attr(k))) T.ru[el.dataset[k]] ??= io(el);

let lang = 'ru';
function setLang(next) {
  lang = T[next] ? next : 'ru';
  document.documentElement.lang = lang;
  document.title = T[lang].title;
  for (const [k, io] of targets) for (const el of all(attr(k))) io(el, T[lang][el.dataset[k]] ?? T.ru[el.dataset[k]]);
  for (const b of all('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
  for (const a of all('.js-tg')) a.href = tg(T[lang].hello);
  sync();
}
// Цвет и форма попадают в сообщение, только если их выбрали сами.
let shade = '', form = '', len = '';
const lengthLine = k => k ? `\n${T[lang].mLength}: ${T[lang][k]}` : '';
function setLength(k) { len = k; sync(); }
const shapeLine = k => k ? `\n${T[lang].mShape}: ${T[lang][k]}` : '';
const colorLine = k => k ? `\n${T[lang].mColor}: ${T[lang][k]}` : '';
function message() {
  const f = document.getElementById('form').elements, t = T[lang], when = f.when.value.trim();
  const who = [f.name?.value, f.surname?.value].map(v => (v || '').trim()).filter(Boolean).join(' '), phone = (f.phone?.value || '').trim();
  const sel = f.service.selectedOptions?.[0], service = sel ? sel.textContent : f.service.value;
  return `${t.hello}${who ? `\n${t.mName}: ${who}` : ''}${phone ? `\n${t.mPhone}: ${phone}` : ''}\n${t.mService}: ${service}${colorLine(shade)}${shapeLine(form)}${lengthLine(len)}${when ? `\n${t.mWhen}: ${when}` : ''}`;
}
function sync() {
  const box = document.getElementById('msg'), on = document.querySelector('[name=shade]:checked'), sh = document.querySelector('[name=form]:checked');
  if (box) box.textContent = message();
  for (const a of all('.js-shade')) a.href = tg(T[lang].hello + colorLine(on?.value) + shapeLine(sh?.value) + lengthLine(len));
}
for (const r of all('[name=shade]')) r.addEventListener('change', () => { shade = r.value; sync(); });
for (const r of all('[name=form]')) r.addEventListener('change', () => { form = r.value; sync(); });
for (const r of all('[name=len]')) r.addEventListener('change', () => setLength(r.value));
document.getElementById('form').addEventListener('input', () => sync());
const tg = text => `https://t.me/${TELEGRAM}?text=${encodeURIComponent(text)}`;

for (const b of all('[data-lang]')) b.onclick = () => {
  setLang(b.dataset.lang);
  try { localStorage.setItem('lang', lang); } catch {}
};
let saved;
try { saved = localStorage.getItem('lang'); } catch {}
setLang(new URLSearchParams(location.search).get('lang') || saved || 'ru');

document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  window.open(tg(message()), '_blank', 'noopener');
};

// Нижняя кнопка на телефоне: после первого экрана и до формы записи.
const sticky = document.querySelector('.sticky'), seen = new Set();
const io = new IntersectionObserver(es => {
  for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
  sticky.classList.toggle('on', seen.size === 0);
});
io.observe(document.querySelector('.hero'));
io.observe(document.querySelector('.contacts'));
for (const el of all('.shades, .foot')) io.observe(el);

;
(() => {
  const btn = document.querySelector('.burger'), menu = document.querySelector('.menu');
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.onclick = () => set(btn.getAttribute('aria-expanded') !== 'true');
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { set(false); btn.focus(); } });
  matchMedia('(min-width:801px)').addEventListener('change', () => set(false));
})();

;
// Примерка цвета и меню, которое прячется при прокрутке вниз.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('.shades');
  const coats = [...document.querySelectorAll('.coat')], brushes = [...document.querySelectorAll('.brush')];
  let now;
  const sweep = () => { if (!still) brushes.forEach((b, n) => b.animate([{ transform: 'translateY(300px)' }, { transform: 'none' }], { duration: 650, delay: n * 80, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' })); };
  const paint = c => {
    section.style.setProperty('--shade', c);
    const first = !now;
    brushes.forEach((b, n) => {
      b.getAnimations().forEach(a => a.cancel());
      coats[n].setAttribute('fill', now || c);
      b.setAttribute('fill', c);
    });
    if (!first) sweep(); // лак ложится от основания ногтя к кончику
    now = c;
  };
  for (const r of document.querySelectorAll('[name=shade]')) {
    r.addEventListener('change', () => paint(r.dataset.c));
    if (r.checked) paint(r.dataset.c);
  }

  // Примерка на своей руке: всё тяжёлое грузится только по нажатию.
  const own = document.querySelector('.try-own');
  own?.addEventListener('click', async () => {
    const fail = document.querySelector('.own-fail'), get = (tag, set) => new Promise((ok, no) => { const el = document.createElement(tag); Object.assign(el, set, { onload: ok, onerror: () => { el.remove(); no(); } }); document.head.append(el); });
    fail.hidden = true;
    try {
      if (!window.openTryon) { own.disabled = true; await get('link', { rel: 'stylesheet', href: own.dataset.css }); await get('script', { src: own.dataset.js }); }
      own.disabled = false; own.focus(); window.openTryon(own.dataset);
    } catch { own.disabled = false; fail.hidden = false; }
  });

  // Форма ногтей: меняются контуры и блики, лак ложится заново.
  let form = 0;
  for (const r of document.querySelectorAll('[name=form]')) r.addEventListener('change', async () => {
    const my = ++form, pre = new Image();
    pre.src = r.dataset.gloss;
    try { await pre.decode(); } catch { return; }
    if (my !== form) return;
    r.dataset.d.split('|').forEach((d, n) => document.querySelectorAll('.hand .nail')[n].setAttribute('d', d));
    document.querySelector('.hand .gloss').setAttribute('href', r.dataset.gloss);
    const ease = { duration: 350, easing: 'ease-out' };
    if (!still) document.querySelectorAll('.hand .coat, .hand .brush, .hand .gloss').forEach(el => el.animate([{ opacity: .35 }, { opacity: 1 }], ease));
  });

  // Длина: контур ногтя вытягивается от основания, блик прячется, если длина не средняя.
  for (const r of document.querySelectorAll('[name=len]')) r.addEventListener('change', () => {
    const k = +r.dataset.k;
    document.querySelectorAll('.hand .nail').forEach(p => { const [x, y] = p.dataset.base.split(' '); p.setAttribute('transform', k === 1 ? '' : `translate(${x} ${y}) scale(${(1 + k) / 2} ${k}) translate(${-x} ${-y})`); });
    document.querySelector('.hand .gloss').style.opacity = k === 1 ? '' : .35;
    if (!still) document.querySelectorAll('.hand .coat, .hand .brush').forEach(el => el.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' }));
  });

  // Тон кожи: новая рука плавно проявляется поверх прежней.
  let turn = 0;
  for (const r of document.querySelectorAll('[name=skin]')) r.addEventListener('change', async () => {
    const my = ++turn, src = r.dataset.img, pre = new Image();
    pre.src = src;
    try { await pre.decode(); } catch { return; }
    if (my !== turn) return;
    const olds = [...document.querySelectorAll('.hand .skin')], top = olds.at(-1), fresh = top.cloneNode();
    fresh.setAttribute('href', src);
    top.after(fresh);
    if (!still) await fresh.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' }).finished;
    olds.forEach(o => o.remove());
  });

  const top = document.querySelector('.top'), desk = matchMedia('(min-width: 901px)');
  let last = scrollY;
  const onScroll = () => {
    if (document.body.classList.contains('menu-open')) return;
    const y = scrollY, d = y - last;
    // На компьютере шапка всегда закреплена сверху, на телефоне прячется при листании вниз
    top.classList.toggle('stuck', desk.matches ? y > 0 : y > innerHeight * .8);
    if (desk.matches) { top.classList.remove('away'); last = y; return; }
    if (Math.abs(d) < 6) return;
    // На телефоне шапка не закрывает закреплённую руку
    const r = document.querySelector('.stage')?.getBoundingClientRect();
    const pinned = r && innerWidth <= 800 && r.top < 60 && r.bottom > 0;
    top.classList.toggle('away', d > 0 || !!pinned);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  top.addEventListener('focusin', () => top.classList.remove('away'));
  onScroll();
})();

;
// Анимации «Журнала» и «Тёмного». Без GSAP или при «уменьшить движение» страница просто статична.
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  // На слабом телефоне анимация пропускает кадры, но не растягивается по времени.
  gsap.ticker.lagSmoothing(0);
  const $ = gsap.utils.toArray;
  const q = s => document.querySelector(s);
  const enter = (el, from, extra = {}) => gsap.from(el, { duration: .9, ease: 'power3.out', ...from, scrollTrigger: { trigger: el, start: 'top 88%', once: true, ...extra } });

  // Чистовой сайт: обложка с фото работ, без веера.
  const lite = () => {
    gsap.from('.hero .shot', { y: 60, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', clearProps: 'all' });
    gsap.from('.hero .cover > *', { y: 30, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: .2, clearProps: 'all' });
    $('.gal .ph').forEach(el => enter(el, { y: 50, autoAlpha: 0 }));
    $('.portrait, .cup').forEach(el => gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    if (q('.prices i')) gsap.from('.prices i', { scaleX: 0, transformOrigin: 'left', duration: 1.1, stagger: .05, ease: 'power2.inOut', scrollTrigger: { trigger: '.prices', start: 'top 80%', once: true } });
  };

  const journal = () => {
    if (!q('.mast')) return lite();
    const blades = $('.blade');
    // Веер раскрывается при загрузке.
    const mast = q('.mast');
    if (!mast.children.length) mast.innerHTML = [...mast.textContent].map(l => `<span>${l}</span>`).join('');
    // Обложка собирается: ногти вылетают веером, буквы встают на места.
    // Готовим её заранее на паузе: в момент удара остаётся только запустить.
    const wait = document.documentElement.classList.contains('intro');
    const show = gsap.timeline({ paused: wait });
    show.from('.fan', { yPercent: 22, duration: 1.5, ease: 'power3.out' }, 0);
    blades.forEach((b, n) => show.from(b.parentNode, { rotation: 0, scale: .5, duration: 1.5, ease: 'back.out(1.25)' }, Math.abs(n - 2) * .09));
    show.from('.mast span', { yPercent: 130, rotation: n => (n - 2.5) * 14, opacity: 0, duration: 1.2, stagger: { each: .07, from: 'center' }, ease: 'back.out(1.5)' }, .15)
      .from('.cover h1, .cover .lead, .cover .btn', { y: 60, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'all' }, .55)
      .from('.top', { y: -70, opacity: 0, duration: .9, ease: 'power3.out', clearProps: 'all' }, .6);
    if (wait) addEventListener('intro:open', () => show.play(), { once: true });
    blades.forEach((b, n) => {
      const a = (n - 2) * 12.5; // тот же угол, что в build.mjs
      // Прокрутка: веер расходится, средний ноготь остаётся.
      b.dataset.out = a * 2.2;
    });

    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, scrub: .4 } });
    tl.to('.cover', { autoAlpha: 0, y: -40, duration: .3 }, 0)
      .to('.mast', { scale: 1.12, duration: 1 }, 0);
    blades.forEach(b => tl.to(b, { rotation: +b.dataset.out, duration: .8 }, 0));
    // Следующий раздел наезжает на обложку, его край выгибается кончиком ногтя.
    tl.to('.tip', { scaleY: 1, duration: .5 }, 0);

    // Веер слегка поворачивается за курсором.
    let off;
    if (matchMedia('(hover:hover)').matches) {
      const turn = gsap.quickTo('.fan', 'rotation', { duration: .8, ease: 'power3.out' });
      const move = e => turn((e.clientX / innerWidth - .5) * 5);
      const hero = q('.hero');
      hero.addEventListener('pointermove', move);
      off = () => hero.removeEventListener('pointermove', move);
    }

    // Работы: стопка раскладывается по местам.
    const first = q('.grid .p1');
    const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    if (first) gsap.from('.grid .ph', { x: (n, el) => innerWidth / 2 - mid(el)[0], y: (n, el) => mid(first)[1] - mid(el)[1], rotation: n => (n - 2) * 7, scale: .7, duration: 1.3, stagger: .06, ease: 'power3.inOut', scrollTrigger: { trigger: '.grid', start: 'top 75%', once: true } });

    $('.portrait').forEach(el => gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    if (q('.prices i')) gsap.from('.prices i', { scaleX: 0, transformOrigin: 'left', duration: 1.1, stagger: .12, ease: 'power2.inOut', scrollTrigger: { trigger: '.prices', start: 'top 80%', once: true } });
    return off;
  };

  const dark = () => {
    gsap.from('.cover > *', { y: 40, autoAlpha: 0, duration: .9, stagger: .1, ease: 'power3.out' });
    // Горы двигаются с разной скоростью, дальние медленнее.
    const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.far', { y: 90, ease: 'none', scrollTrigger: hero });
    gsap.to('.cover', { y: 160, ease: 'none', scrollTrigger: hero });
    gsap.to('.sky', { yPercent: 18, ease: 'none', scrollTrigger: hero });

    // Строки цен загораются по очереди.
    $('.prices li').forEach(li => gsap.fromTo(li.querySelector('span'), { color: '#6f8bab' }, { color: '#ffffff', ease: 'none', scrollTrigger: { trigger: li, start: 'top 85%', end: 'top 55%', scrub: true } }));
    // Ногти поднимаются веером.
    gsap.from('.grid .ph', { yPercent: 55, rotation: n => (n - 2) * 9, transformOrigin: '50% 100%', ease: 'none', stagger: .06, scrollTrigger: { trigger: '.grid', start: 'top bottom', end: 'top 35%', scrub: .8 } });
    gsap.fromTo('.portrait', { clipPath: 'inset(18% 22% 18% 22% round 50%)' }, { clipPath: 'inset(0% 0% 0% 0% round 6%)', ease: 'none', scrollTrigger: { trigger: '.portrait', start: 'top 95%', end: 'top 35%', scrub: .6 } });
    gsap.from('.facts li', { x: -30, autoAlpha: 0, duration: .7, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.facts', start: 'top 88%', once: true } });
  };

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const off = document.body.classList.contains('journal') ? journal() : dark();
    $('h2').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)', y: 40 }, { clipPath: 'inset(0% -5% -25% -5%)', y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    enter('.big', { y: 30, autoAlpha: 0 });
    gsap.from('.word span', { yPercent: 100, stagger: .06, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: .5 } });
    gsap.from('.hand', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.shades', start: 'top bottom', end: 'top 15%', scrub: .5 } });
    return off;
  });

  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  // Пересчёт прокрутки после того, как обложка собралась, чтобы не было рывка.
  addEventListener('intro:end', () => setTimeout(refresh, 1000));
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', refresh));
})();
