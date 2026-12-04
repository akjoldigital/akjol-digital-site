/* ДЕМО: юрточный лагерь в Таш-Рабате. Названия и контакты вымышлены. Часть фото создана ИИ. */
window.SITE = {
  language: "ru",
  business: {
    name: "Караван — юрточный лагерь в Таш-Рабате",
    logoText: "Караван",
    legalName: "Юрточный лагерь «Караван»",
    tagline: "Юрты у караван-сарая Таш-Рабат, Нарынская область",
    phone: "+996 700 000 003",
    whatsapp: "+996 700 000 003",
    email: "camp@example.com",
    address: "Ущелье Таш-Рабат, Ат-Башинский район, Нарынская область"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "ru-RU" },
  theme: { primary: "#3f4b3b", primaryDark: "#22291f", accent: "#a8833f", background: "#f4f2ed", soft: "#e9e6de", text: "#23262a" },
  themeDark: { primary: "#5d6f56", primaryDark: "#0a0b0a", accent: "#d2ad69", background: "#121412", soft: "#1a1d19", text: "#e9e8e2", line: "#2c3029", muted: "#9fa497" },
  skin: "steppe",
  seo: {
    title: "Караван | Юрточный лагерь в Таш-Рабате",
    description: "Тёплые юрты в 300 метрах от караван-сарая Таш-Рабат. Домашняя еда, конные прогулки к озеру Чатыр-Кёль, трансфер из Нарына.",
    shareImage: "assets/img/tr-hero.jpg", favicon: ""
  },
  hero: {
    eyebrow: "У караван-сарая · 3 200 м",
    title: "Юрточный лагерь в Таш-Рабате",
    subtitle: "Тёплые юрты, домашняя еда и тишина Великого шёлкового пути. До озера Чатыр-Кёль — один день верхом.",
    image: "assets/img/tr-hero.jpg",
    primaryButton: "Юрты и цены",
    badges: []
  },
  about: {
    eyebrow: "О лагере",
    title: "Семейный лагерь в ущелье Таш-Рабат",
    text: [
      "Мы — семья из Ат-Баши. Каждое лето ставим восемь юрт в ущелье, в пяти минутах пешком от караван-сарая XV века.",
      "Готовим сами, лошадей держим свои и сами водим гостей к Чатыр-Кёлю и на перевал."
    ],
    image: "assets/img/tr-dusk.jpg",
    stats: [ { value: "8", label: "юрт" }, { value: "3 200 м", label: "над морем" }, { value: "июнь–сент.", label: "сезон" } ]
  },
  features: {
    eyebrow: "Что входит",
    title: "Всё для спокойной ночи в горах",
    items: [
      { icon: "home",  title: "Тёплые юрты",      text: "Печка, толстые одеяла и войлочные ковры. Ночью в горах холодно, в юрте нет." },
      { icon: "food",  title: "Домашняя еда",     text: "Ужин и завтрак включены: свежий хлеб, каймак, лагман, плов." },
      { icon: "map",   title: "Караван-сарай рядом", text: "Пять минут пешком до Таш-Рабата. Расскажем его историю." },
      { icon: "compass", title: "Трансфер",       text: "Заберём из Нарына или Ат-Баши на нашей машине." }
    ]
  },
  toursIntro: {
    eyebrow: "Юрты и цены",
    title: "Где жить и куда сходить",
    text: "Цены с ужином и завтраком. Конные прогулки — с нашим конюхом.",
    note: "Для групп от 6 человек ставим отдельную юрту-столовую. Спросите в WhatsApp."
  },
  tours: [
    {
      name: "Юрта на двоих", tag: "Чаще всего бронируют", image: "assets/img/tr-yurt-inside.jpg",
      duration: "за ночь", difficulty: "Ужин и завтрак", groupSize: "2 гостя", price: 70, priceNote: "за юрту",
      summary: "Две кровати, печка и войлочные ковры. Душ и туалет — в отдельном домике рядом.",
      includes: ["Ужин и завтрак", "Постельное бельё", "Дрова для печки", "Чай в любое время"],
      excludes: ["Трансфер", "Обед"]
    },
    {
      name: "Семейная юрта", image: "assets/img/tr-family.jpg",
      duration: "за ночь", difficulty: "Ужин и завтрак", groupSize: "до 5 гостей", price: 120, priceNote: "за юрту",
      summary: "Большая юрта для семьи или друзей. Детям до 6 лет — бесплатно.",
      includes: ["Ужин и завтрак", "Постельное бельё", "Дрова для печки"],
      excludes: ["Трансфер", "Обед"]
    },
    {
      name: "Верхом к озеру Чатыр-Кёль", tag: "На целый день", image: "assets/img/tr-chatyrkul.jpg",
      duration: "8–9 часов", difficulty: "Для всех уровней", groupSize: "2–8 всадников", price: 45, priceNote: "за человека",
      summary: "Через перевал Таш-Рабат к высокогорному озеру на 3 500 м и обратно в лагерь к ужину.",
      itinerary: [
        "Выезд после завтрака, подъём на перевал (3 900 м).",
        "Обед-пикник у озера Чатыр-Кёль.",
        "Возвращение в лагерь к ужину."
      ],
      includes: ["Лошадь и конюх", "Обед-пикник", "Тёплый дождевик"],
      excludes: ["Пограничное разрешение ($10, оформим за вас)"]
    }
  ],
  galleryTitle: "Лагерь и окрестности",
  gallery: [
    { src: "assets/img/tr-caravanserai.jpg", alt: "Караван-сарай Таш-Рабат" },
    { src: "assets/img/tr-stars.jpg", alt: "Млечный Путь над юртами" },
    { src: "assets/img/tr-dinner.jpg", alt: "Плов на ужин" },
    { src: "assets/img/horse-04.jpg", alt: "Юрты и лошади у гор" },
    { src: "assets/img/ethno-03.jpg", alt: "Купол юрты" },
    { src: "assets/img/tr-lake-horse.jpg", alt: "Лошадь у озера" }
  ],
  reviews: {
    title: "Отзывы гостей",
    summary: { score: "4.9", count: 86, text: "на основе 86 отзывов", url: "" },
    items: [
      { name: "Ирина", from: "Алматы", source: "Google", rating: 5, text: "Ночью было +2, а в юрте тепло. Утром — вид на караван-сарай и свежий хлеб к чаю." },
      { name: "Tom", from: "Нидерланды", source: "Booking", rating: 5, text: "Поездка к Чатыр-Кёлю — лучший день нашего путешествия. Лошади спокойные, конюх заботливый." },
      { name: "Айгерим", from: "Бишкек", source: "Instagram", rating: 5, text: "Чисто, вкусно и очень тихо. Приедем ещё с детьми." }
    ]
  },
  faqTitle: "Полезно знать",
  faq: [
    { q: "Как добраться?", a: "Из Нарына 2 часа на машине, из Бишкека около 7 часов. Можем забрать в Нарыне или Ат-Баши." },
    { q: "Есть ли душ и туалет?", a: "Да, горячий душ и туалет в отдельном домике рядом с юртами." },
    { q: "Холодно ли ночью?", a: "Летом ночью около +2…+8 °C. В юрте печка и тёплые одеяла." },
    { q: "Нужно ли разрешение к Чатыр-Кёлю?", a: "Да, это погранзона. Оформим за вас, нужна копия паспорта за 10 дней." }
  ],
  cta: { title: "Забронировать юрту", text: "Напишите даты и сколько вас — ответим в течение пары часов.", button: "Написать в WhatsApp" },
  contact: { title: "Как с нами связаться", text: "В горах связь слабая, лучше пишите в WhatsApp — ответим, как поймаем сеть.", hours: "Ежедневно, 8:00–21:00", languages: "Русский, кыргызча, English" },
  map: { query: "40.823,75.288", zoom: 10, embedUrl: "" },
  social: { instagram: "https://instagram.com/", facebook: "", tripadvisor: "", youtube: "", tiktok: "", google: "" },
  footer: { text: "Юрточный лагерь у караван-сарая Таш-Рабат, Нарынская область.", legal: "", credit: "Демо-сайт от Ak Jol Digital" },
  labels: {
    themeToggle: "Светлая / тёмная тема",
    navAbout: "О лагере", navTours: "Юрты и цены", navGallery: "Фото", navReviews: "Отзывы", navFaq: "Вопросы", navContact: "Контакты",
    bookNow: "Забронировать", seeTours: "Юрты и цены", chatWhatsapp: "Написать в WhatsApp",
    from: "", bookWhatsapp: "WhatsApp", enquire: "Заявка", tourDetails: "Подробнее",
    itinerary: "Как проходит день", included: "Включено", notIncluded: "Не включено", dates: "Даты",
    formName: "Ваше имя", formTour: "Что интересует", formTourAny: "Пока не выбрал(а)", formDate: "Дата заезда", formPeople: "Гостей",
    formMessage: "Сообщение", formSend: "Отправить в WhatsApp", formSendEmail: "Отправить по почте",
    openPhoto: "Открыть фото", mapTitle: "Карта", msgHello: "Здравствуйте", msgName: "Имя", msgSubject: "Бронирование юрты",
    whatsappMessage: "Здравствуйте, {name}! Нашёл(ла) вас через сайт, хочу узнать про юрты.",
    tourWhatsappMessage: "Здравствуйте, {business}! Интересует «{tour}». Есть места на мои даты?"
  }
};
