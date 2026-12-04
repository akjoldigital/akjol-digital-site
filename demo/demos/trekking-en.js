/* DEMO CONFIG: TREKKING / HIKING operator. All names and details are placeholders.
   Same structure as config.js; see the comments there for how each part works. */
window.SITE = {
  language: "en",
  business: {
    name: "Summit Path Trekking",
    logoText: "Summit Path",
    legalName: "Summit Path Trekking",
    tagline: "Guided treks and hikes to glaciers, passes and alpine lakes",
    phone: "+996 700 000 001",
    whatsapp: "+996 700 000 001",
    email: "treks@example.com",
    address: "Trailhead Road 5, Mountain Town, Example Region"
  },
  currency: { symbol: "$", code: "USD", position: "before", locale: "en-US" },
  theme: { primary: "#1f2a30", primaryDark: "#12181c", accent: "#3d6b73", background: "#ffffff", soft: "#f2f4f3", text: "#16191b" },
  themeDark: { primary: "#3d6b73", primaryDark: "#080a0c", accent: "#86b9c1", background: "#0f1316", soft: "#161b1f", text: "#e8ecee", line: "#263038", muted: "#98a3a9" },
  skin: "bold",
  seo: {
    title: "Summit Path Trekking | Guided mountain treks",
    description: "Day hikes and multi-day treks with certified mountain guides. Tents, food and porters included. Small groups, honest prices.",
    shareImage: "assets/img/trek-01.jpg"
  },
  hero: {
    eyebrow: "With certified mountain guides",
    title: "Trekking in the mountains of Kyrgyzstan",
    subtitle: "Day hikes and multi-day treks to glaciers, passes and alpine lakes. We carry the tents, food and gear.",
    image: "assets/img/trek-hero.jpg",
    badges: ["Certified guides", "Tents & gear included", "Max 10 hikers", "Satellite phone on every trek"]
  },
  about: {
    eyebrow: "Who we are",
    title: "Guides who know every trail",
    text: [
      "We are a team of local mountain guides who have walked these ranges since childhood.",
      "Our treks are paced so you enjoy the views, acclimatise properly and arrive at camp with energy to spare."
    ],
    image: "assets/img/trek-meadow.jpg",
    stats: [ { value: "15", label: "routes" }, { value: "8", label: "guides" }, { value: "4.9★", label: "average rating" } ]
  },
  features: {
    eyebrow: "Why trek with us",
    title: "Safe, comfortable, unforgettable",
    items: [
      { icon: "shield",   title: "Certified guides",   text: "First-aid and mountain-rescue trained." },
      { icon: "mountain", title: "Proper acclimatisation", text: "Itineraries designed for altitude." },
      { icon: "food",     title: "Hot, hearty food",   text: "Our camp cook makes three meals a day." },
      { icon: "leaf",     title: "Leave no trace",     text: "We carry out all waste and support local families." }
    ]
  },
  toursIntro: {
    eyebrow: "Treks & prices",
    title: "Find your trek",
    text: "Prices per person. Group discounts for 4 or more.",
    note: "Gear rental available: sleeping bag $5/day, trekking poles $2/day."
  },
  routesIntro: { eyebrow: "Routes", title: "Where we trek", text: "Our multi-day treks drawn on real terrain, with the distance and climb for every day." },

  tours: [
    {
      name: "Waterfall Day Hike",
      image: "assets/img/trek-02.jpg",
      duration: "1 day, 6 hours walking",
      difficulty: "Easy",
      groupSize: "1-10 hikers",
      price: 39,
      priceNote: "per person",
      summary: "A forest trail to a 30-metre waterfall, with a picnic lunch on the way back.",
      includes: ["Guide", "Picnic lunch", "Transfer from town"]
    },
    {
      name: "Glacier Lake Trek",
      tag: "Most popular",
      image: "assets/img/trek-01.jpg",
      duration: "3 days / 2 nights",
      difficulty: "Moderate",
      groupSize: "2-10 hikers",
      price: 260,
      priceNote: "per person",
      summary: "Camp beside turquoise Ala-Kul lake at 3,530 m, then cross a 3,850 m pass to the hot springs.",
      itinerary: ["Drive to the Karakol gorge and hike up to Sirota camp in the spruce forest.", "Climb to Ala-Kul lake (3,530 m) and camp by the water.", "Over the Ala-Kul pass (3,850 m) to the Altyn-Arashan hot springs, jeep back to Karakol."],
      route: { map: "alakul", tab: "Ala-Kul · 3 days" },
      includes: ["Guide and cook", "Tents and mats", "All meals", "Transfers", "Horse to carry bags"],
      excludes: ["Sleeping bag", "Insurance", "Tips"],
      dates: ["Every Wednesday and Saturday, June to September"]
    },
    {
      name: "High Pass Traverse",
      tag: "Challenging",
      image: "assets/img/trek-pass.jpg",
      duration: "6 days / 5 nights",
      difficulty: "Challenging",
      groupSize: "4-10 hikers",
      price: 690,
      priceNote: "per person",
      summary: "Two passes near 3,800 m, from valley to valley, with tent camps and a night at the hot springs.",
      itinerary: ["Arrival in Karakol and briefing.", "From Jeti-Oguz up the Telety valley to the first camp.", "Over the Telety pass (3,770 m) into the Karakol valley.", "Up to Ala-Kul lake and camp by the water.", "Over the Ala-Kul pass (3,850 m) to the Altyn-Arashan hot springs.", "Down the Arashan gorge to Ak-Suu, transfer back."],
      route: { map: "traverse", tab: "Jeti-Oguz to Ak-Suu · 6 days" },
      includes: ["Guide, cook and porters", "Tents and all meals", "Transfers", "Permits"],
      excludes: ["Flights", "Insurance", "Tips"]
    },
    {
      name: "Private Custom Trek",
      image: "assets/img/trek-moraine.jpg",
      duration: "2-14 days",
      difficulty: "Any level",
      groupSize: "Your group",
      price: "On request",
      summary: "Tell us your dates, fitness and wishes, and we'll design a trek just for you."
    }
  ],
  galleryTitle: "From the trail",
  gallery: [
    { src: "assets/img/trek-skazka.jpg", alt: "Skazka canyon" },
    { src: "assets/img/horse-alakul.jpg", alt: "Ala-Kul lake" },
    { src: "assets/img/trek-sonkul.jpg", alt: "Calm morning on Son-Kul" },
    { src: "assets/img/trek-snow-climb.jpg", alt: "Climbing to the pass" },
    { src: "assets/img/trek-dusk-valley.jpg", alt: "Evening in the valley" },
    { src: "assets/img/trek-10.jpg", alt: "Horse in a snowy forest" }
  ],
  reviews: {
    title: "Hikers' reviews",
    summary: { score: "4.9", count: 85, text: "from 85 reviews", url: "" },
    items: [
      { name: "Lukas", from: "Austria", source: "Google", rating: 5, text: "Perfectly organised. The guide adapted the pace to our group and the camp food was excellent." },
      { name: "Emma", from: "Netherlands", source: "TripAdvisor", rating: 5, text: "The glacier lake was the highlight of our whole trip. Tents were warm and clean." },
      { name: "Daniel", from: "USA", source: "Google", rating: 5, text: "Professional, safe and fun. They even carried our extra bags on a horse!" }
    ]
  },
  faq: [
    { q: "How fit do I need to be?", a: "For easy and moderate treks, you should be able to walk 5-6 hours with breaks. Challenging treks need regular hiking experience." },
    { q: "What about altitude sickness?", a: "Our routes gain height slowly and guides carry oxygen and a first-aid kit. We'll turn back if anyone feels unwell." },
    { q: "Can I rent equipment?", a: "Yes: sleeping bags, poles, rain jackets and boots in most sizes." },
    { q: "When is the season?", a: "June to September for high treks; day hikes from May to October." }
  ],
  cta: { title: "Ready for the mountains?", text: "Tell us your dates and fitness level. We'll suggest the right trek.", button: "Ask a guide on WhatsApp" },
  contact: { title: "Plan your trek", text: "We usually reply within 2 hours.", hours: "Every day, 8:00-21:00", languages: "English, Russian, German" },
  map: { query: "42.5,78.4", zoom: 9 },
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", youtube: "https://youtube.com/" },
  footer: { text: "Guided treks with certified local mountain guides.", legal: "", credit: "Demo site by Ak Jol Digital" },
  labels: { navRoutes: "Routes", seeRoute: "Route map",
    themeToggle: "Light / dark theme", navTours: "Treks", tourDetails: "Itinerary & included" }
};
