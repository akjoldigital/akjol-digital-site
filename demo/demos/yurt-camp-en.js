/* DEMO: yurt camp in Tash Rabat. Names and contacts are made up. Some photos are AI-generated. */
window.SITE = {
  language: "en",
  business: {
    name: "Caravan Yurt Camp, Tash Rabat",
    logoText: "Caravan",
    legalName: "Caravan Yurt Camp",
    tagline: "Yurts by the Tash Rabat caravanserai, Naryn region",
    phone: "+996 700 000 003",
    whatsapp: "+996 700 000 003",
    email: "camp@example.com",
    address: "Tash Rabat gorge, At-Bashy district, Naryn region"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "en-US" },
  theme: { primary: "#3f4b3b", primaryDark: "#22291f", accent: "#a8833f", background: "#f4f2ed", soft: "#e9e6de", text: "#23262a" },
  themeDark: { primary: "#5d6f56", primaryDark: "#0a0b0a", accent: "#d2ad69", background: "#121412", soft: "#1a1d19", text: "#e9e8e2", line: "#2c3029", muted: "#9fa497" },
  skin: "steppe",
  seo: {
    title: "Caravan | Yurt camp in Tash Rabat",
    description: "Warm yurts 300 metres from the Tash Rabat caravanserai. Home cooking, horse rides to Chatyr-Kul lake, transfers from Naryn.",
    shareImage: "assets/img/tr-hero.jpg", favicon: ""
  },
  hero: {
    eyebrow: "By the caravanserai · 3,200 m",
    title: "A yurt camp in Tash Rabat",
    subtitle: "Warm yurts, home cooking and the quiet of the old Silk Road. Chatyr-Kul lake is one day away on horseback.",
    image: "assets/img/tr-hero.jpg",
    primaryButton: "Yurts & prices",
    badges: []
  },
  about: {
    eyebrow: "About the camp",
    title: "A family camp in the Tash Rabat gorge",
    text: [
      "We are a family from At-Bashy. Every summer we put up eight yurts in the gorge, a five-minute walk from the 15th-century caravanserai.",
      "We cook ourselves, keep our own horses and guide guests to Chatyr-Kul and over the pass."
    ],
    image: "assets/img/tr-dusk.jpg",
    stats: [ { value: "8", label: "yurts" }, { value: "3,200 m", label: "altitude" }, { value: "Jun–Sep", label: "season" } ]
  },
  features: {
    eyebrow: "Included",
    title: "Everything for a quiet night in the mountains",
    items: [
      { icon: "home",  title: "Warm yurts",      text: "A stove, thick blankets and felt rugs. Nights are cold up here, the yurt is not." },
      { icon: "food",  title: "Home cooking",    text: "Dinner and breakfast included: fresh bread, kaymak cream, lagman, plov." },
      { icon: "map",   title: "Caravanserai next door", text: "Five minutes on foot to Tash Rabat. We tell you its story." },
      { icon: "compass", title: "Transfers",     text: "We pick you up in Naryn or At-Bashy in our own car." }
    ]
  },
  toursIntro: {
    eyebrow: "Yurts & prices",
    title: "Where to stay and what to do",
    text: "Prices include dinner and breakfast. Horse rides go with our own horseman.",
    note: "For groups of 6 or more we set up a separate dining yurt. Ask on WhatsApp."
  },
  routesIntro: { eyebrow: "Routes", title: "The ride to Chatyr-Kul", text: "The route of our most popular day ride, drawn on real terrain." },

  tours: [
    {
      name: "Yurt for two", tag: "Most booked", image: "assets/img/tr-yurt-inside.jpg",
      duration: "per night", difficulty: "Dinner & breakfast", groupSize: "2 guests", price: 70, priceNote: "per yurt",
      summary: "Two beds, a stove and felt rugs. Shower and toilet in a separate cabin next door.",
      includes: ["Dinner and breakfast", "Bed linen", "Firewood for the stove", "Tea any time"],
      excludes: ["Transfer", "Lunch"]
    },
    {
      name: "Family yurt", image: "assets/img/tr-family.jpg",
      duration: "per night", difficulty: "Dinner & breakfast", groupSize: "up to 5 guests", price: 120, priceNote: "per yurt",
      summary: "A large yurt for a family or friends. Children under 6 stay free.",
      includes: ["Dinner and breakfast", "Bed linen", "Firewood for the stove"],
      excludes: ["Transfer", "Lunch"]
    },
    {
      name: "Ride to Chatyr-Kul lake", tag: "Full day", image: "assets/img/tr-chatyrkul.jpg",
      duration: "8–9 hours", difficulty: "All levels", groupSize: "2–8 riders", price: 45, priceNote: "per person",
      summary: "Over the Tash Rabat pass to the high lake at 3,530 m and back to camp for dinner.",
      itinerary: [
        "Leave after breakfast and climb to the pass (3,970 m).",
        "Picnic lunch by Chatyr-Kul lake.",
        "Ride back to camp for dinner."
      ],
      includes: ["Horse and horseman", "Picnic lunch", "Warm rain cape"],
      route: { map: "chatyrkul", pace: "ride", back: true, rowLabels: ["Morning", "Afternoon"],
        stages: ["Up the Tash Rabat valley and over the pass (3,970 m) to Chatyr-Kul for a picnic.", "Back to camp the same way, in time for dinner."] },
      excludes: ["Border permit ($10, we arrange it for you)"]
    }
  ],
  galleryTitle: "The camp and around",
  gallery: [
    { src: "assets/img/tr-caravanserai.jpg", alt: "The Tash Rabat caravanserai" },
    { src: "assets/img/tr-stars.jpg", alt: "Milky Way over the yurts" },
    { src: "assets/img/tr-dinner.jpg", alt: "Plov for dinner" },
    { src: "assets/img/horse-04.jpg", alt: "Yurts and horses below the peaks" },
    { src: "assets/img/ethno-03.jpg", alt: "Yurt crown" },
    { src: "assets/img/tr-lake-horse.jpg", alt: "A horse by the lake" }
  ],
  reviews: {
    title: "What guests say",
    summary: { score: "4.9", count: 86, text: "from 86 reviews", url: "" },
    items: [
      { name: "Irina", from: "Almaty", source: "Google", rating: 5, text: "It was +2 °C at night and warm in the yurt. In the morning, a view of the caravanserai and fresh bread with tea." },
      { name: "Tom", from: "Netherlands", source: "Booking", rating: 5, text: "The ride to Chatyr-Kul was the best day of our trip. Calm horses and a caring horseman." },
      { name: "Aigerim", from: "Bishkek", source: "Instagram", rating: 5, text: "Clean, tasty and very quiet. We will come back with the kids." }
    ]
  },
  faqTitle: "Good to know",
  faq: [
    { q: "How do I get there?", a: "Two hours by car from Naryn, about seven from Bishkek. We can pick you up in Naryn or At-Bashy." },
    { q: "Is there a shower and toilet?", a: "Yes, a hot shower and toilet in a separate cabin next to the yurts." },
    { q: "Is it cold at night?", a: "Summer nights are about +2 to +8 °C. The yurts have stoves and warm blankets." },
    { q: "Do I need a permit for Chatyr-Kul?", a: "Yes, it is a border zone. We arrange it; send us a passport copy 10 days ahead." }
  ],
  cta: { title: "Book a yurt", text: "Send your dates and group size and we will reply within a couple of hours.", button: "Message us on WhatsApp" },
  contact: { title: "Get in touch", text: "Signal is weak in the mountains, so WhatsApp is best. We reply as soon as we have coverage.", hours: "Daily, 8:00–21:00", languages: "English, Russian, Kyrgyz" },
  map: { query: "40.823,75.288", zoom: 10, embedUrl: "" },
  social: { instagram: "https://instagram.com/", facebook: "", tripadvisor: "", youtube: "", tiktok: "", google: "" },
  footer: { text: "Yurt camp by the Tash Rabat caravanserai, Naryn region.", legal: "", credit: "Demo site by Ak Jol Digital" },
  labels: { navRoutes: "Routes", seeRoute: "Route map",
   
    themeToggle: "Light / dark theme",
    navAbout: "The camp", navTours: "Yurts & prices", navGallery: "Photos", navReviews: "Reviews", navFaq: "FAQ", navContact: "Contact",
    bookNow: "Book", seeTours: "Yurts & prices", chatWhatsapp: "Message on WhatsApp",
    from: "", bookWhatsapp: "WhatsApp", enquire: "Enquire", tourDetails: "Details",
    itinerary: "The day", included: "Included", notIncluded: "Not included", dates: "Dates",
    formName: "Your name", formTour: "Interested in", formTourAny: "Not sure yet", formDate: "Arrival date", formPeople: "Guests",
    formMessage: "Message", formSend: "Send via WhatsApp", formSendEmail: "Send by email",
    openPhoto: "Open photo", mapTitle: "Map", msgHello: "Hello", msgName: "Name", msgSubject: "Yurt booking",
    whatsappMessage: "Hello {name}! I found you on your website and would like to ask about the yurts.",
    tourWhatsappMessage: "Hello {business}! I'm interested in \"{tour}\". Is it available on my dates?"
  }
};
