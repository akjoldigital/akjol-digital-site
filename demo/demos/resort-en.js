/* DEMO: lakeside cottages on Issyk-Kul. Names and contacts are made up. Photos are AI-generated. */
window.SITE = {
  language: "en",
  business: {
    name: "Tolkun Lakeside Cottages, Issyk-Kul",
    logoText: "Tolkun",
    legalName: "Tolkun Lakeside Cottages",
    tagline: "Cottages by the water on the north shore of Issyk-Kul",
    phone: "+996 700 000 005",
    whatsapp: "+996 700 000 005",
    email: "tolkun@example.com",
    address: "7 Beregovaya St, Cholpon-Ata, Issyk-Kul region"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "en-US" },
  theme: { primary: "#135a63", primaryDark: "#0b3a40", accent: "#a8744a", background: "#f7f5f0", soft: "#eaefed", text: "#1b2a2e" },
  themeDark: { primary: "#1d6f78", primaryDark: "#050b0c", accent: "#d9a777", background: "#0c1415", soft: "#121d1f", text: "#e5eeee", line: "#223234", muted: "#93a6a8" },
  skin: "shore",
  seo: {
    title: "Tolkun | Lakeside cottages on Issyk-Kul, Cholpon-Ata",
    description: "Twelve wooden cottages 30 steps from the water: a private beach, a sauna on the shore, breakfast with a mountain view and sunset sailing. North shore of Issyk-Kul.",
    shareImage: "assets/img/sh-hero.jpg", favicon: ""
  },
  hero: {
    eyebrow: "North shore · Cholpon-Ata",
    title: "Lakeside cottages on Issyk-Kul",
    subtitle: "Twelve wooden cottages, a private beach and a sauna by the water. Four hours' drive from Bishkek.",
    image: "assets/img/sh-hero.jpg",
    primaryButton: "Cottages & prices",
    badges: []
  },
  about: {
    eyebrow: "About us",
    title: "Quiet days by the water",
    text: [
      "We built Tolkun on our own stretch of shore: twelve cottages among the pines, thirty steps from the lake.",
      "There is no loud music and no entertainment team. There is a beach, a sauna, fish from the lake and a mountain view from every terrace."
    ],
    image: "assets/img/sh-beach.jpg",
    stats: [ { value: "12", label: "cottages" }, { value: "30 m", label: "to the water" }, { value: "Jun–Sep", label: "season" } ]
  },
  features: {
    eyebrow: "Included",
    title: "Everything people come to Issyk-Kul for",
    items: [
      { icon: "home",  title: "Private beach",       text: "Sand, loungers and umbrellas for guests only. The water reaches +22 °C in July." },
      { icon: "leaf",  title: "Sauna by the water",  text: "A Russian banya on the shore: straight from the steam room into the lake." },
      { icon: "food",  title: "Breakfast with a view", text: "Breakfast on the restaurant terrace is included. Issyk-Kul trout for dinner." },
      { icon: "compass", title: "Transfers",         text: "We meet you at Tamchy airport or in Bishkek." }
    ]
  },
  toursIntro: {
    eyebrow: "Cottages & prices",
    title: "Where to stay and what to do",
    text: "Prices per night with breakfast. Book ahead for July and August.",
    note: "10% off for stays of 5 nights or more. Sauna $25 per hour, book at reception."
  },
  tours: [
    {
      name: "Cottage for two", tag: "By the water", image: "assets/img/sh-room.jpg",
      duration: "per night", difficulty: "Breakfast included", groupSize: "2 guests", price: 110, priceNote: "per cottage",
      summary: "A bedroom with a lake view, a private terrace and shower. Thirty steps to the beach.",
      includes: ["Breakfast", "Beach loungers and towels", "Wi-Fi and parking"],
      excludes: ["Sauna ($25 per hour)", "Dinner"]
    },
    {
      name: "Family cottage", image: "assets/img/sh-terrace.jpg",
      duration: "per night", difficulty: "Breakfast included", groupSize: "up to 5 guests", price: 170, priceNote: "per cottage",
      summary: "Two bedrooms, a living room and a large terrace facing the sunset. Children under 6 stay free.",
      includes: ["Breakfast", "Baby cot on request", "Beach loungers and towels"],
      excludes: ["Sauna ($25 per hour)", "Dinner"]
    },
    {
      name: "Sunset sailing", tag: "2 hours", image: "assets/img/sh-yacht.jpg",
      duration: "2 hours", difficulty: "For everyone", groupSize: "up to 8 guests", price: 35, priceNote: "per person",
      summary: "We leave our pier an hour before sunset. Tea, fruit and the mountains seen from the water.",
      includes: ["Skipper and life jackets", "Tea and fruit", "Blankets"],
      excludes: ["Dinner"]
    }
  ],
  galleryTitle: "Shore, cottages and sunsets",
  gallery: [
    { src: "assets/img/sh-beach.jpg", alt: "The beach with loungers and a mountain view" },
    { src: "assets/img/sh-hero.jpg", alt: "A cottage by the water" },
    { src: "assets/img/sh-food.jpg", alt: "Trout on the restaurant terrace" },
    { src: "assets/img/sh-banya.jpg", alt: "The sauna on the shore at dusk" },
    { src: "assets/img/sh-room.jpg", alt: "Bedroom with a lake view" },
    { src: "assets/img/sh-yacht.jpg", alt: "Yacht at the pier" }
  ],
  reviews: {
    title: "What guests say",
    summary: { score: "4.8", count: 214, text: "from 214 reviews", url: "" },
    items: [
      { name: "Marina", from: "Almaty", source: "Booking", rating: 5, text: "Quiet, clean, and the beach is almost empty even in August. The sauna on the shore is a joy." },
      { name: "Daniel", from: "Germany", source: "Google", rating: 5, text: "We came for three nights and stayed a week. Don't miss the sunset sailing." },
      { name: "Bakyt", from: "Bishkek", source: "Instagram", rating: 5, text: "Great with kids: a gentle slope into the water and tasty breakfasts." }
    ]
  },
  faqTitle: "Good to know",
  faq: [
    { q: "How do I get there?", a: "About four hours by car from Bishkek. Tamchy airport is 30 minutes away, and we can meet you there for $25." },
    { q: "When is beach season?", a: "From late June to early September. The water is warmest in July and August." },
    { q: "Can we come with children?", a: "Yes. The beach slopes gently, and we have baby cots and high chairs in the restaurant." },
    { q: "How do I pay?", a: "30% in advance by bank transfer, the rest on arrival in cash or by card." }
  ],
  cta: { title: "See you at Issyk-Kul", text: "Send your dates and group size, and we will reply with free cottages and prices.", button: "Message us on WhatsApp" },
  contact: { title: "Get in touch", text: "WhatsApp is fastest, or use the form below.", hours: "Daily, 8:00–22:00", languages: "English, Russian, Kyrgyz" },
  map: { query: "42.649,77.083", zoom: 12, embedUrl: "" },
  social: { instagram: "https://instagram.com/", facebook: "", tripadvisor: "", youtube: "", tiktok: "", google: "" },
  footer: { text: "Cottages on the north shore of Issyk-Kul, Cholpon-Ata.", legal: "", credit: "Demo site by Ak Jol Digital" },
  labels: {
    themeToggle: "Light / dark theme",
    navAbout: "About", navTours: "Cottages", navGallery: "Photos", navReviews: "Reviews", navFaq: "FAQ", navContact: "Contact",
    bookNow: "Book", seeTours: "Cottages & prices", chatWhatsapp: "Message on WhatsApp",
    from: "", bookWhatsapp: "WhatsApp", enquire: "Enquire", tourDetails: "Details",
    itinerary: "Programme", included: "Included", notIncluded: "Not included", dates: "Dates",
    formName: "Your name", formTour: "Interested in", formTourAny: "Not sure yet", formDate: "Arrival date", formPeople: "Guests",
    formMessage: "Message", formSend: "Send via WhatsApp", formSendEmail: "Send by email",
    openPhoto: "Open photo", mapTitle: "Map", msgHello: "Hello", msgName: "Name", msgSubject: "Cottage booking",
    whatsappMessage: "Hello {name}! I found you on your website and would like to ask about the cottages.",
    tourWhatsappMessage: "Hello {business}! I'm interested in \"{tour}\". Is it available on my dates?"
  }
};
