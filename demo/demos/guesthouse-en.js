/* DEMO: guesthouse in Bokonbaevo. Names and contacts are made up. Some photos are AI-generated. */
window.SITE = {
  language: "en",
  business: {
    name: "Oruk Guesthouse, Bokonbaevo",
    logoText: "Oruk",
    legalName: "Oruk Guesthouse",
    tagline: "A family guesthouse on the south shore of Issyk-Kul",
    phone: "+996 700 000 004",
    whatsapp: "+996 700 000 004",
    email: "oruk@example.com",
    address: "12 Atakan St, Bokonbaevo, Ton district, Issyk-Kul region"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "en-US" },
  theme: { primary: "#2c5a75", primaryDark: "#183447", accent: "#b9772c", background: "#fbfaf7", soft: "#eef2f3", text: "#1d2830" },
  themeDark: { primary: "#3a7396", primaryDark: "#070c10", accent: "#e0a75e", background: "#0f171d", soft: "#15212a", text: "#e6edf0", line: "#23323d", muted: "#93a3ad" },
  skin: "lake",
  seo: {
    title: "Oruk | Guesthouse in Bokonbaevo, Issyk-Kul",
    description: "A cosy family guesthouse in Bokonbaevo: rooms with breakfast, an apricot garden, 10 minutes to the Issyk-Kul beach. Eagle hunters, Skazka canyon and yurt makers nearby.",
    shareImage: "assets/img/gh-hero.jpg", favicon: ""
  },
  hero: {
    eyebrow: "Guesthouse · Bokonbaevo, Issyk-Kul",
    title: "A guesthouse in Bokonbaevo",
    subtitle: "Six cosy rooms, an apricot garden and home-made breakfast. The south shore of Issyk-Kul is 10 minutes away.",
    image: "assets/img/gh-hero.jpg",
    primaryButton: "Rooms & prices",
    badges: []
  },
  about: {
    eyebrow: "About us",
    title: "We host guests like family",
    text: [
      "We are the Asanov family. Our grandfather built the house, and the apricot garden has been growing here for forty years.",
      "We know every master in the area: eagle hunters, the yurt makers of Kyzyl-Tuu and the guides to Skazka canyon."
    ],
    image: "assets/img/gh-courtyard.jpg",
    stats: [ { value: "6", label: "rooms" }, { value: "10 min", label: "to the beach" }, { value: "4.9", label: "on Booking" } ]
  },
  features: {
    eyebrow: "Why stay with us",
    title: "Quiet, clean and homely",
    items: [
      { icon: "food",  title: "Home-made breakfast", text: "Fresh bread, apricot jam, kaymak cream and eggs from our own yard." },
      { icon: "home",  title: "Private bathrooms",   text: "Every room has its own bathroom and hot water around the clock." },
      { icon: "leaf",  title: "Garden and tapchan",  text: "Evening tea in the garden under the apricot trees." },
      { icon: "compass", title: "Trips nearby",      text: "Eagle hunters, Skazka canyon, the Kyzyl-Tuu yurt makers and the beach." }
    ]
  },
  toursIntro: {
    eyebrow: "Rooms & trips",
    title: "Where to stay and what to see",
    text: "Prices per night with breakfast. Trips go with local guides.",
    note: "Dinner on request, $7 per person. 10% off for stays of 4 nights or more."
  },
  tours: [
    {
      name: "Double room", tag: "Garden view", image: "assets/img/gh-room.jpg",
      duration: "per night", difficulty: "Breakfast included", groupSize: "1–2 guests", price: 40, priceNote: "per room",
      summary: "Twin beds or one large bed, private bathroom, window onto the garden.",
      includes: ["Breakfast", "Wi-Fi", "Parking", "Tea and coffee all day"],
      excludes: ["Dinner ($7)"]
    },
    {
      name: "Family room", image: "assets/img/gh-family-room.jpg",
      duration: "per night", difficulty: "Breakfast included", groupSize: "up to 4 guests", price: 60, priceNote: "per room",
      summary: "Two rooms, a private bathroom and a door onto the terrace. Baby cot on request.",
      includes: ["Breakfast", "Wi-Fi", "Parking"],
      excludes: ["Dinner ($7)"]
    },
    {
      name: "Eagle hunters and yurt makers", tag: "Half day", image: "assets/img/ethno-eagle-head.jpg",
      duration: "4 hours", difficulty: "For everyone", groupSize: "up to 6 guests", price: 35, priceNote: "per person",
      summary: "An eagle-hunting show and a visit to the yurt workshops of Kyzyl-Tuu village.",
      includes: ["Transfer", "Eagle show", "Yurt workshop"],
      excludes: ["Souvenirs"]
    },
    {
      name: "Skazka canyon and the beach", tag: "Half day", image: "assets/img/trek-skazka.jpg",
      duration: "5 hours", difficulty: "Easy walk", groupSize: "up to 6 guests", price: 25, priceNote: "per person",
      summary: "A walk through the red rocks of Skazka canyon and a swim on the south shore of Issyk-Kul.",
      includes: ["Transfer", "Water", "Entry ticket"],
      excludes: ["Lunch"]
    }
  ],
  galleryTitle: "House, garden and around",
  gallery: [
    { src: "assets/img/gh-village.jpg", alt: "A village house among poplars" },
    { src: "assets/img/gh-beach.jpg", alt: "South shore of Issyk-Kul" },
    { src: "assets/img/gh-courtyard.jpg", alt: "Roses in the garden" },
    { src: "assets/img/gh-breakfast.jpg", alt: "Home-made breakfast" },
    { src: "assets/img/gh-shore.jpg", alt: "An empty beach in the morning" },
    { src: "assets/img/ethno-bluehour.jpg", alt: "Yurt and horses at dusk" }
  ],
  reviews: {
    title: "What guests say",
    summary: { score: "4.9", count: 132, text: "from 132 reviews", url: "" },
    items: [
      { name: "Elena", from: "Novosibirsk", source: "Booking", rating: 5, text: "Clean, quiet, and the best breakfasts of the whole trip. Our host gave us apricots for the road." },
      { name: "Lukas", from: "Germany", source: "Google", rating: 5, text: "Our hosts set up a meeting with an eagle hunter. Very warm people." },
      { name: "Nurlan", from: "Almaty", source: "Instagram", rating: 5, text: "Evening tea in the garden is the reason we want to come back." }
    ]
  },
  faqTitle: "Good to know",
  faq: [
    { q: "How do I get there?", a: "Four hours from Bishkek by car or minibus to Bokonbaevo. We can meet you at the bus station." },
    { q: "Is there parking?", a: "Yes, free, inside our gated yard." },
    { q: "Can we come with children?", a: "Yes. We have a baby cot and high chair, and the garden is safe to play in." },
    { q: "How do I pay?", a: "Cash (som or dollars) or bank transfer. No prepayment needed." }
  ],
  cta: { title: "See you at Issyk-Kul", text: "Send your dates and we will reply within the hour.", button: "Message us on WhatsApp" },
  contact: { title: "Book a room", text: "WhatsApp is fastest, or send the form below.", hours: "Daily, 7:00–22:00", languages: "English, Russian, Kyrgyz" },
  map: { query: "42.115,76.99", zoom: 13, embedUrl: "" },
  social: { instagram: "https://instagram.com/", facebook: "", tripadvisor: "", youtube: "", tiktok: "", google: "" },
  footer: { text: "A family guesthouse in Bokonbaevo, on the south shore of Issyk-Kul.", legal: "", credit: "Demo site by Ak Jol Digital" },
  labels: {
    themeToggle: "Light / dark theme",
    navAbout: "About", navTours: "Rooms", navGallery: "Photos", navReviews: "Reviews", navFaq: "FAQ", navContact: "Contact",
    bookNow: "Book", seeTours: "Rooms & prices", chatWhatsapp: "Message on WhatsApp",
    from: "", bookWhatsapp: "WhatsApp", enquire: "Enquire", tourDetails: "What's included",
    itinerary: "Programme", included: "Included", notIncluded: "Not included", dates: "Dates",
    formName: "Your name", formTour: "Room or trip", formTourAny: "Not sure yet", formDate: "Arrival date", formPeople: "Guests",
    formMessage: "Message", formSend: "Send via WhatsApp", formSendEmail: "Send by email",
    openPhoto: "Open photo", mapTitle: "Map", msgHello: "Hello", msgName: "Name", msgSubject: "Booking",
    whatsappMessage: "Hello {name}! I found you on your website. Do you have rooms available?",
    tourWhatsappMessage: "Hello {business}! I'm interested in \"{tour}\". Is it free on my dates?"
  }
};
