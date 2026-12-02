/* ДЕМО: коттеджи на Иссык-Куле. Названия и контакты вымышлены. Фото созданы ИИ. */
window.SITE = {
  language: "ru",
  business: {
    name: "Толкун — коттеджи на берегу Иссык-Куля",
    logoText: "Толкун",
    legalName: "Коттеджи «Толкун»",
    tagline: "Коттеджи у воды на северном берегу Иссык-Куля",
    phone: "+996 700 000 005",
    whatsapp: "+996 700 000 005",
    email: "tolkun@example.com",
    address: "Береговая ул. 7, Чолпон-Ата, Иссык-Кульская область"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "ru-RU" },
  theme: { primary: "#135a63", primaryDark: "#0b3a40", accent: "#a8744a", background: "#f7f5f0", soft: "#eaefed", text: "#1b2a2e" },
  themeDark: { primary: "#1d6f78", primaryDark: "#050b0c", accent: "#d9a777", background: "#0c1415", soft: "#121d1f", text: "#e5eeee", line: "#223234", muted: "#93a6a8" },
  skin: "shore",
  seo: {
    title: "Толкун | Коттеджи на берегу Иссык-Куля, Чолпон-Ата",
    description: "Двенадцать деревянных коттеджей в 30 шагах от воды: свой пляж, баня на берегу, завтраки с видом на горы и прогулки на яхте. Северный берег Иссык-Куля.",
    shareImage: "assets/img/sh-hero.jpg", favicon: ""
  },
  hero: {
    eyebrow: "Северный берег · Чолпон-Ата",
    title: "Коттеджи на берегу Иссык-Куля",
    subtitle: "Двенадцать деревянных коттеджей, свой пляж и баня у воды. Из Бишкека — четыре часа по трассе.",
    image: "assets/img/sh-hero.jpg",
    primaryButton: "Коттеджи и цены",
    badges: []
  },
  about: {
    eyebrow: "О нас",
    title: "Тихий отдых у самой воды",
    text: [
      "Мы построили «Толкун» на своём участке берега: двенадцать коттеджей среди сосен, в тридцати шагах от воды.",
      "Здесь нет громкой музыки и анимации. Есть пляж, баня, рыба из озера и вид на горы с каждой террасы."
    ],
    image: "assets/img/sh-beach.jpg",
    stats: [ { value: "12", label: "коттеджей" }, { value: "30 м", label: "до воды" }, { value: "июнь–сент.", label: "сезон" } ]
  },
  features: {
    eyebrow: "Что входит",
    title: "Всё, ради чего едут на Иссык-Куль",
    items: [
      { icon: "home",  title: "Свой пляж",       text: "Песок, лежаки и зонтики только для гостей. В июле вода прогревается до +22 °C." },
      { icon: "leaf",  title: "Баня у воды",     text: "Русская баня на берегу: из парилки — сразу в озеро." },
      { icon: "food",  title: "Завтрак с видом", text: "Завтрак на террасе ресторана включён. На ужин — иссык-кульская форель." },
      { icon: "compass", title: "Трансфер",      text: "Встретим в аэропорту Тамчы или в Бишкеке." }
    ]
  },
  toursIntro: {
    eyebrow: "Коттеджи и цены",
    title: "Где жить и чем заняться",
    text: "Цены за ночь с завтраком. На июль и август лучше бронировать заранее.",
    note: "От 5 ночей — скидка 10%. Баня — $25 в час, запись на ресепшене."
  },
  tours: [
    {
      name: "Коттедж на двоих", tag: "У самой воды", image: "assets/img/sh-room.jpg",
      duration: "за ночь", difficulty: "Завтрак включён", groupSize: "2 гостя", price: 110, priceNote: "за коттедж",
      summary: "Спальня с видом на озеро, своя терраса и душ. До пляжа тридцать шагов.",
      includes: ["Завтрак", "Лежаки и полотенца на пляже", "Wi-Fi и парковка"],
      excludes: ["Баня ($25 в час)", "Ужин"]
    },
    {
      name: "Семейный коттедж", image: "assets/img/sh-terrace.jpg",
      duration: "за ночь", difficulty: "Завтрак включён", groupSize: "до 5 гостей", price: 170, priceNote: "за коттедж",
      summary: "Две спальни, гостиная и большая терраса с видом на закат. Детям до 6 лет — бесплатно.",
      includes: ["Завтрак", "Детская кроватка по запросу", "Лежаки и полотенца на пляже"],
      excludes: ["Баня ($25 в час)", "Ужин"]
    },
    {
      name: "Закат на яхте", tag: "2 часа", image: "assets/img/sh-yacht.jpg",
      duration: "2 часа", difficulty: "Для всех", groupSize: "до 8 гостей", price: 35, priceNote: "за человека",
      summary: "Выходим от нашего причала за час до заката. Чай, фрукты и вид на горы с воды.",
      includes: ["Капитан и спасжилеты", "Чай и фрукты", "Пледы"],
      excludes: ["Ужин"]
    }
  ],
  galleryTitle: "Берег, коттеджи и закаты",
  gallery: [
    { src: "assets/img/sh-beach.jpg", alt: "Пляж с лежаками и видом на горы" },
    { src: "assets/img/sh-hero.jpg", alt: "Коттедж у воды" },
    { src: "assets/img/sh-food.jpg", alt: "Форель на террасе ресторана" },
    { src: "assets/img/sh-banya.jpg", alt: "Баня на берегу вечером" },
    { src: "assets/img/sh-room.jpg", alt: "Спальня с видом на озеро" },
    { src: "assets/img/sh-yacht.jpg", alt: "Яхта у причала" }
  ],
  reviews: {
    title: "Отзывы гостей",
    summary: { score: "4.8", count: 214, text: "на основе 214 отзывов", url: "" },
    items: [
      { name: "Марина", from: "Алматы", source: "Booking", rating: 5, text: "Тихо, чисто, и пляж почти пустой даже в августе. Баня на берегу — отдельная радость." },
      { name: "Daniel", from: "Германия", source: "Google", rating: 5, text: "Приехали на три ночи и остались на неделю. Закат на яхте — обязательно." },
      { name: "Бакыт", from: "Бишкек", source: "Instagram", rating: 5, text: "Отличное место с детьми: пологий вход в воду и вкусные завтраки." }
    ]
  },
  faqTitle: "Полезно знать",
  faq: [
    { q: "Как добраться?", a: "Из Бишкека около 4 часов на машине. Из аэропорта Тамчы — 30 минут, встретим за $25." },
    { q: "Когда пляжный сезон?", a: "С конца июня до начала сентября. Теплее всего вода в июле и августе." },
    { q: "Можно с детьми?", a: "Да. Вход в воду пологий, есть детские кроватки и стульчики в ресторане." },
    { q: "Как оплатить?", a: "Предоплата 30% переводом, остальное при заезде наличными или картой." }
  ],
  cta: { title: "Ждём вас на Иссык-Куле", text: "Напишите даты и сколько вас — пришлём свободные коттеджи и цены.", button: "Написать в WhatsApp" },
  contact: { title: "Как с нами связаться", text: "Быстрее всего в WhatsApp. Можно и через форму ниже.", hours: "Ежедневно, 8:00–22:00", languages: "Русский, кыргызча, English" },
  map: { query: "42.649,77.083", zoom: 12, embedUrl: "" },
  social: { instagram: "https://instagram.com/", facebook: "", tripadvisor: "", youtube: "", tiktok: "", google: "" },
  footer: { text: "Коттеджи на северном берегу Иссык-Куля, Чолпон-Ата.", legal: "", credit: "Демо-сайт от Ak Jol Digital" },
  labels: {
    themeToggle: "Светлая / тёмная тема",
    navAbout: "О нас", navTours: "Коттеджи", navGallery: "Фото", navReviews: "Отзывы", navFaq: "Вопросы", navContact: "Контакты",
    bookNow: "Забронировать", seeTours: "Коттеджи и цены", chatWhatsapp: "Написать в WhatsApp",
    from: "", bookWhatsapp: "WhatsApp", enquire: "Заявка", tourDetails: "Подробнее",
    itinerary: "Программа", included: "Включено", notIncluded: "Не включено", dates: "Даты",
    formName: "Ваше имя", formTour: "Что интересует", formTourAny: "Пока не выбрал(а)", formDate: "Дата заезда", formPeople: "Гостей",
    formMessage: "Сообщение", formSend: "Отправить в WhatsApp", formSendEmail: "Отправить по почте",
    openPhoto: "Открыть фото", mapTitle: "Карта", msgHello: "Здравствуйте", msgName: "Имя", msgSubject: "Бронирование коттеджа",
    whatsappMessage: "Здравствуйте, {name}! Нашёл(ла) вас через сайт, хочу узнать про коттеджи.",
    tourWhatsappMessage: "Здравствуйте, {business}! Интересует «{tour}». Есть места на мои даты?"
  }
};
