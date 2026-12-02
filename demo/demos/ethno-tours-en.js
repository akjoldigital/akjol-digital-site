/* DEMO: ethno and cultural tours. All names and details are placeholders. */
window.SITE = {
  language: "en",
  business: {
    name: "Nomad Culture Tours",
    logoText: "Nomad",
    legalName: "Nomad Culture Tours",
    tagline: "Kok-boru, eagle hunters, yurts and nomad life with local families",
    phone: "+996 700 000 002",
    whatsapp: "+996 700 000 002",
    email: "tours@example.com",
    address: "Bishkek, trips all over Kyrgyzstan"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "en-US" },
  theme: { primary: "#5b2c22", primaryDark: "#3a1d17", accent: "#a2553c", background: "#f7f2ea", soft: "#efe6d8", text: "#2b211c" },
  themeDark: { primary: "#8c3b2e", primaryDark: "#0f0b09", accent: "#d08a6c", background: "#1a1411", soft: "#221a16", text: "#f0e6da", line: "#3a2e27", muted: "#b3a294" },
  skin: "felt",
  seo: {
    title: "Nomad | Culture tours in Kyrgyzstan",
    description: "Kok-boru, eagle hunting, building a yurt and life with a nomad family. Small groups, local guides.",
    shareImage: "assets/img/ethno-03.jpg"
  },
  hero: {
    eyebrow: "Nomad · with local families",
    title: "Culture tours in Kyrgyzstan",
    subtitle: "Kok-boru, eagle hunters, building a yurt and a night with a nomad family on the summer pastures. Living culture, not a museum.",
    image: "assets/img/ethno-03.jpg",
    badges: ["May to September", "Up to 10 guests", "Local families", "English · Русский"]
  },
  about: {
    eyebrow: "About us",
    title: "We grew up on the jailoo",
    text: [
      "Our guides come from families who still keep horses, put up yurts and hunt with golden eagles. We do not stage shows for tourists. We take you where this is simply everyday life.",
      "Part of every tour price stays with the families who host you."
    ],
    image: "assets/img/ethno-eagle-portrait.jpg",
    stats: [ { value: "12", label: "partner families" }, { value: "2 000+", label: "guests" }, { value: "8", label: "years of tours" } ]
  },
  features: {
    eyebrow: "Why us",
    title: "Real, not staged",
    items: [
      { icon: "home",   title: "A night with a family",        text: "Yurt, kumys, beshbarmak and talks by the stove." },
      { icon: "users",  title: "Small groups",        text: "Up to 10 people, so we never crowd our hosts." },
      { icon: "globe",  title: "Guide and interpreter",      text: "Explains the traditions and translates your talks with the family." },
      { icon: "camera", title: "Photos welcome", text: "We agree it with the hosts in advance." }
    ]
  },
  toursIntro: { eyebrow: "Tours & prices", title: "Choose your experience", text: "Prices per person for groups of 4 or more." },
  tours: [
    {
      name: "Build a yurt", tag: "For everyone", image: "assets/img/ethno-yurtframe.jpg",
      duration: "1 day", difficulty: "Easy", groupSize: "Up to 10", price: 60, priceNote: "per person",
      summary: "Put up a yurt with a local family: lattice walls, the tunduk crown, felt. Lunch inside the yurt you built.",
      includes: ["Transfer from Bishkek", "Guide", "Workshop", "Lunch"],
      dates: ["Daily, May to September"]
    },
    {
      name: "Kok-boru and a village feast", tag: "Most popular", image: "assets/img/ethno-kokboru.jpg",
      duration: "2 days / 1 night", difficulty: "Easy", groupSize: "Up to 10", price: 140, priceNote: "per person",
      summary: "A real kok-boru match, horse races, wrestling on horseback and a night in a yurt with a player's family.",
      itinerary: ["Leave Bishkek, lunch on the way.", "Kok-boru and traditional games.", "Dinner and a night in a yurt.", "Morning with the family, drive back."],
      includes: ["Transport", "Guide", "Meals", "Night in a yurt"],
      excludes: ["Drinks"],
      dates: ["Weekends, June to August"]
    },
    {
      name: "Eagle hunter and taigan", image: "assets/img/ethno-07.jpg",
      duration: "1 day", difficulty: "Easy", groupSize: "2–8", price: 85, priceNote: "per person",
      summary: "Meet a hunter and his golden eagle, watch a hunting display and meet the taigan, the ancient Kyrgyz sighthound.",
      includes: ["Transport", "Guide", "Hunting display", "Lunch"]
    },
    {
      name: "Private ethno tour", image: "assets/img/ethno-06.jpg",
      duration: "Your choice", difficulty: "Any", groupSize: "1–20", price: "From $150 per group",
      summary: "A wedding, Nooruz, a nomad festival: we will match it to your dates."
    }
  ],
  galleryTitle: "Moments from our tours",
  gallery: [
    { src: "assets/img/ethno-03.jpg", alt: "Yurt crown with tassels" },
    { src: "assets/img/ethno-kokboru2.jpg", alt: "Kok-boru at full gallop" },
    { src: "assets/img/ethno-06.jpg", alt: "Inside a red yurt" },
    { src: "assets/img/ethno-eagle.jpg", alt: "Golden eagle" },
    { src: "assets/img/ethno-yurtframe.jpg", alt: "Building a yurt" },
    { src: "assets/img/ethno-kokboru.jpg", alt: "Kok-boru players" },
    { src: "assets/img/ethno-07.jpg", alt: "Taigan hound" },
    { src: "assets/img/tr-dinner.jpg", alt: "Dastarkhan in the yurt" }
  ],
  reviews: {
    title: "Guest reviews",
    summary: { score: "5.0", count: 140, text: "based on 140 reviews", url: "" },
    items: [
      { name: "Claire", from: "France", source: "Google", rating: 5, text: "Kok-boru up close is powerful. And we will remember the night in the family yurt for years." },
      { name: "Peter", from: "Germany", source: "TripAdvisor", rating: 5, text: "The eagle hunter talked about his bird for an hour. Nothing staged, all real." },
      { name: "Olga", from: "Novosibirsk", source: "Google", rating: 5, text: "We built a yurt as a family and the kids loved it. Great guide." }
    ]
  },
  faqTitle: "Good to know",
  faq: [
    { q: "Where do tours start?", a: "We pick you up from your hotel in Bishkek. We can also meet you in Karakol or Cholpon-Ata." },
    { q: "When are kok-boru games held?", a: "Mostly on summer weekends and holidays. We will tell you the nearest dates." },
    { q: "Is it good for children?", a: "Yes, especially building a yurt and meeting the eagle hunter. Children under 12 get 30% off." },
    { q: "Where do we sleep?", a: "In a family yurt: warm blankets, a separate guest yurt, outdoor toilet." }
  ],
  cta: { title: "Want to see nomad life?", text: "Send us your dates and we will find a feast or game for that time.", button: "Ask on WhatsApp" },
  contact: { title: "Plan your tour", text: "WhatsApp is the fastest way to reach us.", hours: "Daily, 9:00–20:00", languages: "English, Русский, Kyrgyz" },
  map: { query: "42.8746,74.6122", zoom: 8 },
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tripadvisor: "https://tripadvisor.com/" },
  footer: { text: "Culture tours in Kyrgyzstan with local families.", legal: "", credit: "Demo site by Ak Jol Digital" },
  labels: { themeToggle: "Light / dark theme", navTours: "Tours", tourDetails: "Itinerary & included" }
};
