/* ДЕМО: этно- и культурные туры. Все названия и данные вымышлены. */
window.SITE = {
  language: "ru",
  business: {
    name: "Кочевник — культурные туры",
    logoText: "Кочевник",
    legalName: "Кочевник",
    tagline: "Кок-бору, беркутчи, юрты и кочевая жизнь с местными семьями",
    phone: "+996 700 000 002",
    whatsapp: "+996 700 000 002",
    email: "tours@example.com",
    address: "Бишкек, выезды по всему Кыргызстану"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "ru-RU" },
  theme: { primary: "#5b2c22", primaryDark: "#3a1d17", accent: "#a2553c", background: "#f7f2ea", soft: "#efe6d8", text: "#2b211c" },
  themeDark: { primary: "#8c3b2e", primaryDark: "#0f0b09", accent: "#d08a6c", background: "#1a1411", soft: "#221a16", text: "#f0e6da", line: "#3a2e27", muted: "#b3a294" },
  skin: "felt",
  seo: {
    title: "Кочевник | Культурные туры по Кыргызстану",
    description: "Кок-бору, охота с беркутом, сборка юрты и жизнь в кочевой семье. Малые группы, местные гиды.",
    shareImage: "assets/img/ethno-03.jpg"
  },
  hero: {
    eyebrow: "Кочевник · с местными семьями",
    title: "Культурные туры по Кыргызстану",
    subtitle: "Кок-бору, беркутчи, сборка юрты и ночь в кочевой семье на джайлоо. Культура вживую, а не в музее.",
    image: "assets/img/ethno-03.jpg",
    badges: ["Май — сентябрь", "До 10 гостей", "Местные семьи", "Русский · English"]
  },
  about: {
    eyebrow: "О нас",
    title: "Мы выросли на джайлоо",
    text: [
      "Наши гиды — из семей, где до сих пор держат лошадей, ставят юрты и охотятся с беркутом. Мы не показываем «шоу для туристов», а берём вас туда, где это просто жизнь.",
      "Часть денег с каждого тура остаётся у семей, которые вас принимают."
    ],
    image: "assets/img/ethno-eagle-portrait.jpg",
    stats: [ { value: "12", label: "семей-партнёров" }, { value: "2 000+", label: "гостей" }, { value: "8", label: "лет туров" } ]
  },
  features: {
    eyebrow: "Почему мы",
    title: "Настоящее, а не постановка",
    items: [
      { icon: "home",   title: "Ночь в семье",        text: "Юрта, кумыс, бешбармак и разговоры у печки." },
      { icon: "users",  title: "Малые группы",        text: "До 10 человек, чтобы не мешать хозяевам." },
      { icon: "globe",  title: "Гид-переводчик",      text: "Объясняет традиции и переводит разговоры с семьёй." },
      { icon: "camera", title: "Можно фотографировать", text: "Договариваемся с мастерами заранее." }
    ]
  },
  toursIntro: { eyebrow: "Туры и цены", title: "Выберите впечатление", text: "Цены за человека при группе от 4 человек." },
  tours: [
    {
      name: "Юрта своими руками", tag: "Для всех", image: "assets/img/ethno-yurtframe.jpg",
      duration: "1 день", difficulty: "Лёгкая", groupSize: "До 10", price: 60, priceNote: "за человека",
      summary: "Вместе с семьёй собираем юрту: решётки, купол-тюндюк, войлок. Обед внутри своей юрты.",
      includes: ["Трансфер из Бишкека", "Гид", "Мастер-класс", "Обед"],
      dates: ["Ежедневно с мая по сентябрь"]
    },
    {
      name: "Кок-бору и праздник в аиле", tag: "Самый популярный", image: "assets/img/ethno-kokboru.jpg",
      duration: "2 дня / 1 ночь", difficulty: "Лёгкая", groupSize: "До 10", price: 140, priceNote: "за человека",
      summary: "Настоящая игра кок-бору, скачки, борьба на конях и ночь в юрте с семьёй игроков.",
      itinerary: ["Выезд из Бишкека, обед в пути.", "Кок-бору и национальные игры.", "Ужин и ночь в юрте.", "Утро с семьёй, возвращение."],
      includes: ["Транспорт", "Гид", "Питание", "Ночь в юрте"],
      excludes: ["Напитки"],
      dates: ["По выходным, июнь — август"]
    },
    {
      name: "Беркутчи и тайган", image: "assets/img/ethno-07.jpg",
      duration: "1 день", difficulty: "Лёгкая", groupSize: "2–8", price: 85, priceNote: "за человека",
      summary: "Встреча с охотником и его беркутом, показ охоты и знакомство с тайганом — древней киргизской борзой.",
      includes: ["Транспорт", "Гид", "Показ охоты", "Обед"]
    },
    {
      name: "Индивидуальный культурный тур", image: "assets/img/ethno-06.jpg",
      duration: "На ваш выбор", difficulty: "Любая", groupSize: "1–20", price: "От $150 за группу",
      summary: "Свадьба, праздник Нооруз, фестиваль кочевников — подберём под ваши даты."
    }
  ],
  galleryTitle: "Моменты наших туров",
  gallery: [
    { src: "assets/img/ethno-03.jpg", alt: "Купол юрты с кистями" },
    { src: "assets/img/ethno-kokboru2.jpg", alt: "Кок-бору на скаку" },
    { src: "assets/img/ethno-06.jpg", alt: "Внутри красной юрты" },
    { src: "assets/img/ethno-eagle.jpg", alt: "Беркут" },
    { src: "assets/img/ethno-yurtframe.jpg", alt: "Сборка юрты" },
    { src: "assets/img/ethno-kokboru.jpg", alt: "Игроки кок-бору" },
    { src: "assets/img/ethno-07.jpg", alt: "Тайган" },
    { src: "assets/img/tr-dinner.jpg", alt: "Дастархан в юрте" }
  ],
  reviews: {
    title: "Отзывы гостей",
    summary: { score: "5.0", count: 140, text: "на основе 140 отзывов", url: "" },
    items: [
      { name: "Клэр", from: "Франция", source: "Google", rating: 5, text: "Кок-бору вблизи — это мощно. А ночь в юрте с семьёй мы будем вспоминать годами." },
      { name: "Петер", from: "Германия", source: "TripAdvisor", rating: 5, text: "Беркутчи рассказывал о своей птице целый час. Никакой постановки, всё по-настоящему." },
      { name: "Ольга", from: "Новосибирск", source: "Google", rating: 5, text: "Собирали юрту всей семьёй, дети в восторге. Отличный гид." }
    ]
  },
  faqTitle: "Полезно знать",
  faq: [
    { q: "Откуда выезд?", a: "Забираем из отеля в Бишкеке. Можно встретить и в Караколе или Чолпон-Ате." },
    { q: "Когда проходят игры кок-бору?", a: "Чаще всего по выходным летом и на праздниках. Подскажем ближайшие даты." },
    { q: "Подходит для детей?", a: "Да, особенно сборка юрты и встреча с беркутчи. Детям до 12 лет — скидка 30%." },
    { q: "Где ночуем?", a: "В юрте у семьи: тёплые одеяла, отдельная юрта для гостей, туалет на улице." }
  ],
  cta: { title: "Хотите увидеть кочевую жизнь?", text: "Напишите даты — подберём праздник или игру на это время.", button: "Спросить в WhatsApp" },
  contact: { title: "Спланировать тур", text: "Быстрее всего отвечаем в WhatsApp.", hours: "Ежедневно, 9:00–20:00", languages: "Русский, English, кыргызча" },
  map: { query: "42.8746,74.6122", zoom: 8 },
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tripadvisor: "https://tripadvisor.com/" },
  footer: { text: "Культурные туры по Кыргызстану с местными семьями.", legal: "", credit: "Демо-сайт от Ak Jol Digital" },
  labels: { themeToggle: "Светлая / тёмная тема",
    navAbout: "О нас", navTours: "Туры", navGallery: "Фото", navReviews: "Отзывы", navFaq: "Вопросы", navContact: "Контакты",
    bookNow: "Забронировать", seeTours: "Туры и цены", chatWhatsapp: "Написать в WhatsApp",
    from: "от", bookWhatsapp: "WhatsApp", enquire: "Заявка", tourDetails: "Программа и что включено",
    itinerary: "Программа", included: "Включено", notIncluded: "Не включено", dates: "Даты",
    formName: "Ваше имя", formTour: "Тур", formTourAny: "Пока не выбрал(а)", formDate: "Желаемая дата", formPeople: "Человек",
    formMessage: "Сообщение", formSend: "Отправить в WhatsApp", formSendEmail: "Отправить по почте",
    openPhoto: "Открыть фото", mapTitle: "Карта", msgHello: "Здравствуйте", msgName: "Имя", msgSubject: "Заявка на тур",
    whatsappMessage: "Здравствуйте, {name}! Нашёл(ла) вас через сайт, хочу узнать про туры.",
    tourWhatsappMessage: "Здравствуйте, {business}! Интересует тур «{tour}». Есть места на мои даты?"
  }
};
