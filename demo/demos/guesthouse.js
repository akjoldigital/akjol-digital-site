/* ДЕМО: гостевой дом в Боконбаево. Названия и контакты вымышлены. Часть фото создана ИИ. */
window.SITE = {
  language: "ru",
  business: {
    name: "Өрүк — гостевой дом в Боконбаево",
    logoText: "Өрүк",
    legalName: "Гостевой дом «Өрүк»",
    tagline: "Семейный гостевой дом на южном берегу Иссык-Куля",
    phone: "+996 700 000 004",
    whatsapp: "+996 700 000 004",
    email: "oruk@example.com",
    address: "ул. Атакан 12, с. Боконбаево, Тонский район, Иссык-Кульская область"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "ru-RU" },
  theme: { primary: "#2c5a75", primaryDark: "#183447", accent: "#b9772c", background: "#fbfaf7", soft: "#eef2f3", text: "#1d2830" },
  themeDark: { primary: "#3a7396", primaryDark: "#070c10", accent: "#e0a75e", background: "#0f171d", soft: "#15212a", text: "#e6edf0", line: "#23323d", muted: "#93a3ad" },
  skin: "lake",
  seo: {
    title: "Өрүк | Гостевой дом в Боконбаево, Иссык-Куль",
    description: "Уютный семейный гостевой дом в Боконбаево: номера с завтраком, абрикосовый сад, 10 минут до пляжа Иссык-Куля. Беркутчи, каньон Сказка и мастера юрт рядом.",
    shareImage: "assets/img/gh-hero.jpg", favicon: ""
  },
  hero: {
    eyebrow: "Гостевой дом · Боконбаево, Иссык-Куль",
    title: "Гостевой дом в Боконбаево",
    subtitle: "Шесть уютных номеров, абрикосовый сад и домашний завтрак. До южного берега Иссык-Куля — 10 минут.",
    image: "assets/img/gh-hero.jpg",
    primaryButton: "Номера и цены",
    badges: []
  },
  about: {
    eyebrow: "О нас",
    title: "Принимаем гостей как родственников",
    text: [
      "Мы — семья Асановых. Дом построил наш дедушка, а сад с абрикосами растёт здесь уже сорок лет.",
      "Знаем всех мастеров в округе: беркутчи, юртовщиков из Кызыл-Туу и гидов в каньон Сказка."
    ],
    image: "assets/img/gh-courtyard.jpg",
    stats: [ { value: "6", label: "номеров" }, { value: "10 мин", label: "до пляжа" }, { value: "4.9", label: "на Booking" } ]
  },
  features: {
    eyebrow: "Почему у нас",
    title: "Тихо, чисто и по-домашнему",
    items: [
      { icon: "food",  title: "Домашний завтрак", text: "Свежий хлеб, абрикосовое варенье, каймак и яйца из нашего двора." },
      { icon: "home",  title: "Свои ванные",      text: "В каждом номере своя ванная и горячая вода круглосуточно." },
      { icon: "leaf",  title: "Сад и топчан",     text: "Вечером — чай в саду под абрикосами." },
      { icon: "compass", title: "Поездки рядом",  text: "Беркутчи, каньон Сказка, юртовщики Кызыл-Туу и пляж." }
    ]
  },
  toursIntro: {
    eyebrow: "Номера и поездки",
    title: "Где жить и что посмотреть",
    text: "Цены за ночь с завтраком. Поездки организуем с местными гидами.",
    note: "Ужин по запросу — $7 с человека. Скидка 10% при проживании от 4 ночей."
  },
  tours: [
    {
      name: "Двухместный номер", tag: "С видом на сад", image: "assets/img/gh-room.jpg",
      duration: "за ночь", difficulty: "Завтрак включён", groupSize: "1–2 гостя", price: 40, priceNote: "за номер",
      summary: "Две кровати или одна большая, своя ванная, окно в сад.",
      includes: ["Завтрак", "Wi-Fi", "Парковка", "Чай и кофе весь день"],
      excludes: ["Ужин ($7)"]
    },
    {
      name: "Семейный номер", image: "assets/img/gh-family-room.jpg",
      duration: "за ночь", difficulty: "Завтрак включён", groupSize: "до 4 гостей", price: 60, priceNote: "за номер",
      summary: "Две комнаты, своя ванная и выход на террасу. Детская кроватка по запросу.",
      includes: ["Завтрак", "Wi-Fi", "Парковка"],
      excludes: ["Ужин ($7)"]
    },
    {
      name: "Беркутчи и юртовщики", tag: "Полдня", image: "assets/img/ethno-eagle-head.jpg",
      duration: "4 часа", difficulty: "Для всех", groupSize: "до 6 гостей", price: 35, priceNote: "за человека",
      summary: "Показ охоты с беркутом и мастерская юрт в селе Кызыл-Туу.",
      includes: ["Трансфер", "Показ беркутчи", "Мастерская юрт"],
      excludes: ["Сувениры"]
    },
    {
      name: "Каньон Сказка и пляж", tag: "Полдня", image: "assets/img/trek-skazka.jpg",
      duration: "5 часов", difficulty: "Лёгкая прогулка", groupSize: "до 6 гостей", price: 25, priceNote: "за человека",
      summary: "Прогулка по красным скалам каньона Сказка и купание на южном берегу Иссык-Куля.",
      includes: ["Трансфер", "Вода", "Входной билет"],
      excludes: ["Обед"]
    }
  ],
  galleryTitle: "Дом, сад и окрестности",
  gallery: [
    { src: "assets/img/gh-village.jpg", alt: "Сельский дом среди тополей" },
    { src: "assets/img/gh-beach.jpg", alt: "Южный берег Иссык-Куля" },
    { src: "assets/img/gh-courtyard.jpg", alt: "Розы в саду" },
    { src: "assets/img/gh-breakfast.jpg", alt: "Домашний завтрак" },
    { src: "assets/img/gh-shore.jpg", alt: "Пустой пляж утром" },
    { src: "assets/img/ethno-bluehour.jpg", alt: "Юрта и лошади в сумерках" }
  ],
  reviews: {
    title: "Отзывы гостей",
    summary: { score: "4.9", count: 132, text: "на основе 132 отзывов", url: "" },
    items: [
      { name: "Елена", from: "Новосибирск", source: "Booking", rating: 5, text: "Чисто, тихо, а завтраки — лучшие за всю поездку. Хозяйка дала нам с собой абрикосы." },
      { name: "Lukas", from: "Германия", source: "Google", rating: 5, text: "Хозяева устроили нам встречу с беркутчи. Очень тёплые люди." },
      { name: "Нурлан", from: "Алматы", source: "Instagram", rating: 5, text: "Вечерний чай в саду — то, ради чего хочется вернуться." }
    ]
  },
  faqTitle: "Полезно знать",
  faq: [
    { q: "Как добраться?", a: "Из Бишкека 4 часа на машине или маршрутке до Боконбаево. Можем встретить на автостанции." },
    { q: "Есть ли парковка?", a: "Да, бесплатная, во дворе за воротами." },
    { q: "Можно с детьми?", a: "Да. Есть детская кроватка и стульчик, а в саду безопасно играть." },
    { q: "Как оплатить?", a: "Наличными (сомы, доллары) или переводом. Предоплата не нужна." }
  ],
  cta: { title: "Ждём вас на Иссык-Куле", text: "Напишите даты — ответим в течение часа.", button: "Написать в WhatsApp" },
  contact: { title: "Забронировать номер", text: "Быстрее всего ответим в WhatsApp, или отправьте форму ниже.", hours: "Ежедневно, 7:00–22:00", languages: "Русский, кыргызча, English" },
  map: { query: "42.115,76.99", zoom: 13, embedUrl: "" },
  social: { instagram: "https://instagram.com/", facebook: "", tripadvisor: "", youtube: "", tiktok: "", google: "" },
  footer: { text: "Семейный гостевой дом в Боконбаево, южный берег Иссык-Куля.", legal: "", credit: "Демо-сайт от Ak Jol Digital" },
  labels: {
    themeToggle: "Светлая / тёмная тема",
    navAbout: "О нас", navTours: "Номера", navGallery: "Фото", navReviews: "Отзывы", navFaq: "Вопросы", navContact: "Контакты",
    bookNow: "Забронировать", seeTours: "Номера и цены", chatWhatsapp: "Написать в WhatsApp",
    from: "", bookWhatsapp: "WhatsApp", enquire: "Заявка", tourDetails: "Что включено",
    itinerary: "Программа", included: "Включено", notIncluded: "Не включено", dates: "Даты",
    formName: "Ваше имя", formTour: "Номер или поездка", formTourAny: "Пока не выбрал(а)", formDate: "Дата заезда", formPeople: "Гостей",
    formMessage: "Сообщение", formSend: "Отправить в WhatsApp", formSendEmail: "Отправить по почте",
    openPhoto: "Открыть фото", mapTitle: "Карта", msgHello: "Здравствуйте", msgName: "Имя", msgSubject: "Бронирование",
    whatsappMessage: "Здравствуйте, {name}! Нашёл(ла) вас через сайт, есть ли свободные номера?",
    tourWhatsappMessage: "Здравствуйте, {business}! Интересует «{tour}». Свободно на мои даты?"
  }
};
