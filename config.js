/* Настройки сайта Ak Jol Digital. Меняйте только этот файл. */
window.AGENCY = {
  brand: "Ak Jol Digital",
  domain: "akjoldigital.com",
  whatsapp: "996553359010",   // только цифры, с кодом страны
  // true = после отправки формы ещё и открывается WhatsApp с заявкой. false = заявка только на почту.
  whatsappForm: false,
  telegram: "akjoldigital",   // без @
  email: "uluk@akjoldigital.com",
  instagram: "akjol.digital", // без @
  // Ключ Web3Forms (web3forms.com): заявки с формы приходят на почту.
  // Ключ публичный, его можно хранить здесь. Пусто = заявки на почту не уходят.
  formKey: "fc28133b-b591-4c11-b02a-65b4c853dfab",
  city: "Бишкек",
  cityEn: "Bishkek",
  cityKy: "Бишкек",

  // Цена: один платёж, без абонентской платы
  price: 600,
  includes: [
    "Сайт на русском и английском",
    "Тексты пишем сами, по вашим программам и голосовым",
    "До 15 туров или номеров с описанием (каждый следующий +$15)",
    "Домен на ваше имя, хостинг и HTTPS",
    "Заявки с сайта в WhatsApp и на почту",
    "Карточка в Google Картах",
    "Два круга правок до запуска",
    "30 дней бесплатных исправлений после запуска",
    "Одно обновление текстов и цен в течение 6 месяцев"
  ],
  includesEn: [
    "Website in Russian and English",
    "We write the texts for you, from your itineraries and voice messages",
    "Up to 15 tours or rooms with descriptions (+$15 each after that)",
    "Domain in your name, hosting and HTTPS",
    "Booking requests go straight to your WhatsApp and email",
    "Google Maps listing",
    "Two rounds of revisions before launch",
    "30 days of free fixes after launch",
    "One free text and price update within 6 months"
  ],
  includesKy: [
    "Сайт орусча жана англисче",
    "Тексттерди сиздин программаларыңыз жана үн кабарларыңыз боюнча өзүбүз жазабыз",
    "Сүрөттөмөсү менен 15ке чейин тур же бөлмө (андан ары ар бири +$15)",
    "Сиздин атыңыздагы домен, хостинг жана HTTPS",
    "Сайттан келген өтүнмөлөр WhatsApp'ка жана почтага",
    "Google Карталардагы баракча",
    "Ишке киргизүүгө чейин эки жолу оңдоо",
    "Ишке киргенден кийин 30 күн акысыз оңдоо",
    "6 айдын ичинде тексттерди жана бааларды бир жолу жаңыртуу"
  ],
  afterNoteKy: "Андан кийин керек болгондо өзгөртөбүз, ар бир өзгөртүү $30–⁠50. Ай сайын төлөм жок.",
  afterNoteEn: "After that, changes as needed at $30–⁠50 each. No monthly fee.",
  afterNote: "Потом — правки по необходимости, $30–⁠50 за раз. Абонентской платы нет.",

  // Доплаты: сейчас только третий язык (считается в форме по полю «Языки»)
  extras: [
    { id: "lang",  name: "Третий язык", nameEn: "Third language", nameKy: "Үчүнчү тил", price: 100, perUnit: true }
  ],
  includedTours: 15,
  extraTourPrice: 15,
  firstClientsDiscount: 50, // % для первых 5 клиентов (0 — выключить)

  demos: [
    { title: "Конные туры", titleEn: "Horse-riding tours", titleKy: "Атчан турлар", img: "assets/img/demo-horse.jpg", url: "demo/?demo=horse-riding" },
    { title: "Треккинг", titleEn: "Trekking", titleKy: "Треккинг", img: "assets/img/demo-trek.jpg",  url: "demo/?demo=trekking" },
    { title: "Культурные туры", titleEn: "Cultural tours", titleKy: "Маданий турлар", img: "assets/img/demo-ethno.jpg", url: "demo/?demo=ethno-tours" },
    { title: "Юрточный лагерь в Таш-Рабате", titleEn: "Yurt camp in Tash Rabat", titleKy: "Таш-Рабаттагы боз үй лагери", img: "assets/img/demo-yurt.jpg", url: "demo/?demo=yurt-camp" },
    { title: "Гостевой дом в Боконбаево", titleEn: "Guesthouse in Bokonbaevo", titleKy: "Бөкөнбаевдеги конок үй", img: "assets/img/demo-guesthouse.jpg", url: "demo/?demo=guesthouse" },
    { title: "Коттеджи на Иссык-Куле", titleEn: "Lakeside cottages on Issyk-Kul", titleKy: "Ысык-Көлдөгү коттедждер", img: "assets/img/demo-resort.jpg", url: "demo/?demo=resort" }
  ]
};
