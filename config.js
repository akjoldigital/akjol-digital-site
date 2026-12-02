/* Настройки сайта Ak Jol Digital. Меняйте только этот файл. */
window.AGENCY = {
  brand: "Ak Jol Digital",
  domain: "akjoldigital.com",
  whatsapp: "996553359010",   // только цифры, с кодом страны
  telegram: "akjoldigital",   // без @
  email: "uluk@akjoldigital.com",
  instagram: "akjol.digital", // без @
  city: "Бишкек",
  cityEn: "Bishkek",
  cityKy: "Бишкек",

  // Цена: один платёж, без абонентской платы
  price: 750,
  includes: [
    "Сайт на русском и английском",
    "До 15 туров или номеров с описанием",
    "Домен на ваше имя, хостинг и HTTPS",
    "Заявки с сайта в WhatsApp и на почту",
    "Карточка в Google Картах",
    "Два круга правок до запуска",
    "30 дней бесплатных исправлений после запуска",
    "Одно обновление текстов и цен в течение 6 месяцев"
  ],
  includesEn: [
    "Website in Russian and English",
    "Up to 15 tours or rooms with descriptions",
    "Domain in your name, hosting and HTTPS",
    "Requests from the site to WhatsApp and email",
    "Google Maps listing",
    "Two rounds of revisions before launch",
    "30 days of free fixes after launch",
    "One update of texts and prices within 6 months"
  ],
  includesKy: [
    "Сайт орусча жана англисче",
    "Сүрөттөмөсү менен 15ке чейин тур же бөлмө",
    "Сиздин атыңыздагы домен, хостинг жана HTTPS",
    "Сайттан келген өтүнмөлөр WhatsApp'ка жана почтага",
    "Google Картадагы баракча",
    "Ишке киргизүүгө чейин эки жолу оңдоо",
    "Ишке киргенден кийин 30 күн акысыз оңдоо",
    "6 айдын ичинде тексттерди жана бааларды бир жолу жаңыртуу"
  ],
  afterNoteKy: "Андан кийин керек болгондо өзгөртөбүз, бир жолу $30–50. Ай сайын төлөм жок.",
  afterNoteEn: "After that, changes as needed at $30–50 each. No monthly fee.",
  afterNote: "Потом — правки по необходимости, $30–50 за раз. Абонентской платы нет.",

  // Доплаты (используются в форме для расчёта)
  extras: [
    { id: "lang",  name: "Третий язык", nameEn: "Third language", nameKy: "Үчүнчү тил", price: 100, perUnit: true },
    { id: "logo",  name: "Логотип", nameEn: "Logo", nameKy: "Логотип", price: 150 },
    { id: "copy",  name: "Напишем тексты за вас", nameEn: "We write the texts for you", nameKy: "Тексттерди биз жазып беребиз", price: 100 },
    { id: "pay",   name: "Онлайн-оплата на сайте", nameEn: "Online payment on the site", nameKy: "Сайтта онлайн төлөм", price: 200 }
  ],
  includedTours: 15,
  extraTourPrice: 15,
  firstClientsDiscount: 30, // % для первых 5 клиентов (0 — выключить)

  demos: [
    { title: "Конные туры", titleEn: "Horse riding", titleKy: "Атчан турлар", img: "assets/img/demo-horse.jpg", url: "demo/?demo=horse-riding" },
    { title: "Треккинг", titleEn: "Trekking", titleKy: "Треккинг", img: "assets/img/demo-trek.jpg",  url: "demo/?demo=trekking" },
    { title: "Культурные туры", titleEn: "Culture tours", titleKy: "Маданий турлар", img: "assets/img/demo-ethno.jpg", url: "demo/?demo=ethno-tours" },
    { title: "Юрточный лагерь в Таш-Рабате", titleEn: "Yurt camp in Tash Rabat", titleKy: "Таш-Рабаттагы боз үй лагери", img: "assets/img/demo-yurt.jpg", url: "demo/?demo=yurt-camp" },
    { title: "Гостевой дом в Боконбаево", titleEn: "Guesthouse in Bokonbaevo", titleKy: "Боконбаеводогу конок үй", img: "assets/img/demo-guesthouse.jpg", url: "demo/?demo=guesthouse" },
    { title: "Коттеджи на Иссык-Куле", titleEn: "Lakeside cottages on Issyk-Kul", titleKy: "Ысык-Көлдөгү коттедждер", img: "assets/img/demo-resort.jpg", url: "demo/?demo=resort" }
  ]
};
