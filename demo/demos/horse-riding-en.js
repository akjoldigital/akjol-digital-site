/* =====================================================================
   SITE CONFIG  -  the ONLY file you edit to make a new client website.
   ---------------------------------------------------------------------
   Rules that keep it working:
   - Keep the quotes "..." around text, and the commas at the end of lines.
   - To hide a whole section (e.g. FAQ), delete it or set it to null.
   - Photos: put files in assets/img/ and write their path, e.g. "assets/img/hero.jpg".
     Recommended: hero 1920px wide, tours 1200px, gallery 1000px, all JPG/WebP under 300 KB.
   - Prices: a number (e.g. 650) shows as "from $650". Text (e.g. "On request")
     is shown exactly as written.
   - After saving, refresh the browser. If the page is blank, press F12 and
     read the red error: it names the line with the missing comma or quote.
   This demo: HORSE RIDING operator. All names and details are placeholders.
   ===================================================================== */
window.SITE = {
  language: "en",

  business: {
    name: "Wild Mane Horse Treks",
    logoText: "Wild Mane",              // short name shown in the top bar
    logo: "",                           // optional logo image, e.g. "assets/img/logo.png"
    legalName: "Wild Mane Horse Treks",  // shown in the copyright line
    tagline: "Multi-day horse riding adventures in the high mountains",
    phone: "+996 700 000 000",          // shown on the site and used for "call" links
    whatsapp: "+996 700 000 000",       // WhatsApp number with country code
    email: "hello@example.com",
    address: "Main Street 1, Mountain Village, Example Region"
  },

  currency: { symbol: "$", code: "USD", position: "before", locale: "en-US" },

  theme: { primary: "#3b3127", primaryDark: "#211b16", accent: "#8b6a4f", background: "#f5f2ec", soft: "#ece6dc", text: "#26231f" },
  themeDark: { primary: "#8b6a4f", primaryDark: "#0c0b0a", accent: "#c4a07e", background: "#161412", soft: "#1e1b18", text: "#ece5d9", line: "#34302b", muted: "#a59c90" },
  skin: "rugged",

  seo: {
    title: "Wild Mane Horse Treks | Horse riding tours in the mountains",
    description: "Small-group horse riding treks from 1 to 7 days: alpine lakes, nomad yurts and local guides. Book directly with the local operator.",
    shareImage: "assets/img/horse-hero.jpg",   // picture shown when the link is shared
    favicon: ""
  },

  hero: {
    eyebrow: "Locally owned · Since 2012",
    title: "Ride wild valleys to alpine lakes",
    subtitle: "Small-group horse treks with local horsemen, nights in nomad yurts and fresh mountain food. Beginners welcome.",
    image: "assets/img/horse-hero.jpg",
    badges: ["Well-trained, calm horses", "Groups of max 8", "Helmets included", "Free cancellation 30 days"]
  },

  about: {
    eyebrow: "Our story",
    title: "A family of horsemen, sharing our mountains",
    text: [
      "We are a small family business from the mountains. Our horses are born and raised here, and our guides grew up in the saddle.",
      "Every trek is planned around the horses' welfare and your comfort: steady pace, good food and safe, sure-footed horses."
    ],
    image: "assets/img/horse-climb.jpg",
    stats: [
      { value: "12+", label: "years riding" },
      { value: "40", label: "horses" },
      { value: "2,000+", label: "happy riders" }
    ]
  },

  features: {
    eyebrow: "Why ride with us",
    title: "Everything taken care of",
    intro: "You bring the curiosity. We handle horses, guides, food, camps and transfers.",
    // icon options: shield, users, star, map, mountain, compass, heart, leaf, clock, camera, home, food, globe
    items: [
      { icon: "heart",    title: "Happy, healthy horses", text: "Rested horses, good saddles and a vet-checked herd." },
      { icon: "users",    title: "Small groups",          text: "Maximum 8 riders with two local guides." },
      { icon: "home",     title: "Nomad yurt stays",      text: "Sleep in warm felt yurts beside the lake." },
      { icon: "shield",   title: "Safety first",          text: "Helmets, first-aid trained guides and a support car." }
    ]
  },

  toursIntro: {
    eyebrow: "Tours & prices",
    title: "Choose your ride",
    text: "Prices are per person and include horse, guide, meals and accommodation.",
    note: "Private dates available for groups of 2 or more. Ask us on WhatsApp."
  },

  routesIntro: { eyebrow: "Routes", title: "Where we ride", text: "Each multi-day ride drawn on real terrain, with the distance and climb for every day." },

  tours: [
    {
      name: "Half-Day Valley Ride",
      tag: "Best for beginners",
      image: "assets/img/horse-stream.jpg",
      duration: "4 hours",
      difficulty: "Beginner",
      groupSize: "1-8 riders",
      price: 45,
      priceNote: "per person",
      summary: "A gentle ride through flower meadows to a viewpoint over the valley, with tea at a shepherd's camp.",
      includes: ["Horse and saddle", "Local guide", "Helmet", "Tea and snacks"],
      excludes: ["Transfer from the city"]
    },
    {
      name: "3-Day Lake Trek",
      tag: "Most popular",
      image: "assets/img/horse-pov-lake.jpg",
      duration: "3 days / 2 nights",
      difficulty: "Beginner-friendly",
      groupSize: "2-8 riders",
      price: 290,
      priceNote: "per person",
      summary: "Cross a 3,440 m pass to Song-Kul lake and spend two nights in nomad yurts.",
      itinerary: [
        "Meet in Kyzart village and ride up the valley to a shepherds' camp.",
        "Over the pass (3,440 m) and down to the yurts on the Song-Kul shore.",
        "Morning gallop along the north shore, then the car takes you back to Kochkor."
      ],
      includes: ["Horses and guides", "2 nights in yurts", "All meals", "Helmets"],
      excludes: ["Travel insurance", "Drinks", "Tips"],
      dates: ["Every Saturday, June to September", "Private dates on request"],
      route: { map: "songkul", pace: "ride", tab: "Song-Kul · 3 days" }
    },
    {
      name: "7-Day Nomad Expedition",
      tag: "Experienced riders",
      image: "assets/img/horse-lone-valley.jpg",
      duration: "7 days / 6 nights",
      difficulty: "Experienced",
      groupSize: "4-8 riders",
      price: 890,
      priceNote: "per person",
      summary: "A week in the saddle over three passes, with eagle hunters, hot springs and wild camps.",
      itinerary: [
        "Arrival in Karakol, welcome dinner and horse fitting.",
        "From Jyrgalan over a low pass to the summer pastures.",
        "Second pass (3,510 m) to a high camp.",
        "Rest day at camp: eagle-hunting demonstration.",
        "Third pass (3,670 m) and down through spruce forest to the Altyn-Arashan hot springs.",
        "Down the Arashan gorge to Ak-Suu and a farewell feast.",
        "Transfer to the airport."
      ],
      includes: ["Horses, guides and support car", "6 nights (yurts and guesthouse)", "All meals", "Airport transfer"],
      route: { map: "karakol-ride", pace: "ride", tab: "Jyrgalan to Ak-Suu · 7 days" },
      excludes: ["Flights", "Travel insurance", "Tips"]
    }
  ],

  galleryTitle: "Life on the trail",
  gallery: [
    { src: "assets/img/horse-white-snow.jpg", alt: "Grey horse in spring snow" },
    { src: "assets/img/horse-foal.jpg", alt: "Foal crossing a stream" },
    { src: "assets/img/horse-grazing.jpg", alt: "Saddled horse at rest" },
    { src: "assets/img/horse-sonkul-dusk.jpg", alt: "Evening at Son-Kul" },
    { src: "assets/img/horse-snow.jpg", alt: "Rider under a snowy peak" },
    { src: "assets/img/horse-05b.jpg", alt: "Rider above the valley" },
    { src: "assets/img/horse-chestnut.jpg", alt: "One of our chestnuts" },
    { src: "assets/img/horse-alakul.jpg", alt: "Ala-Kul lake" }
  ],

  reviews: {
    title: "What our riders say",
    // summary: link it to your TripAdvisor / Google reviews page
    summary: { score: "4.9", count: 120, text: "from 120 reviews", url: "" },
    items: [
      { name: "Anna", from: "Germany", source: "TripAdvisor", rating: 5, text: "I had never ridden before and felt safe the whole time. The yurt nights by the lake were magical." },
      { name: "James", from: "UK", source: "Google", rating: 5, text: "Well-organised, great horses and the food was much better than expected. Highly recommended." },
      { name: "Sofia", from: "Spain", source: "TripAdvisor", rating: 5, text: "Our guide knew every family along the way. It felt like being part of the community." }
    ]
  },

  faqTitle: "Good to know",
  faq: [
    { q: "Do I need riding experience?", a: "Not for the half-day and 3-day treks. We match every rider with a calm horse and teach the basics before we start." },
    { q: "Is there a weight limit?", a: "For the horses' welfare the limit is 95 kg including clothing." },
    { q: "What should I bring?", a: "Long trousers, sturdy shoes with a small heel, a warm layer, rain jacket, sunscreen and a water bottle. We send a full list after booking." },
    { q: "How do I pay?", a: "A 30% deposit secures your place; the rest is paid on arrival. Cash, card or bank transfer." },
    { q: "What is your cancellation policy?", a: "Free cancellation up to 30 days before the start. After that the deposit is non-refundable." }
  ],

  cta: {
    title: "Ready to ride?",
    text: "Send us your dates and we'll reply within a few hours with availability.",
    button: "Check availability on WhatsApp"
  },

  contact: {
    title: "Plan your ride",
    text: "Message us on WhatsApp for the fastest answer, or send the form below.",
    hours: "Every day, 8:00-20:00 (local time)",
    languages: "English, Russian, local language"
  },

  map: {
    // Easiest: write a place name or "lat,lng". Or paste an embedUrl from Google Maps > Share > Embed a map.
    query: "41.9,75.0",
    zoom: 9,
    embedUrl: ""
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tripadvisor: "",
    youtube: "",
    tiktok: "",
    google: ""
  },

  footer: {
    text: "Horse riding treks with local guides. Licensed tour operator.",
    legal: "Licence No. 000000",
    credit: "Demo site by Ak Jol Digital"
  },

  /* Text used in buttons and headings. Translate these to make the site
     in another language (also set language above, e.g. "ru", "de"). */
  labels: { navRoutes: "Routes", seeRoute: "Route map",
    themeToggle: "Light / dark theme",
    navAbout: "About", navTours: "Tours", navGallery: "Gallery", navReviews: "Reviews", navFaq: "FAQ", navContact: "Contact",
    bookNow: "Book now", seeTours: "See tours & prices", chatWhatsapp: "Chat on WhatsApp",
    from: "from", bookWhatsapp: "WhatsApp", enquire: "Enquire", tourDetails: "Itinerary & what's included",
    itinerary: "Itinerary", included: "Included", notIncluded: "Not included", dates: "Dates",
    formName: "Your name", formTour: "Tour", formTourAny: "Not sure yet", formDate: "Preferred date", formPeople: "People",
    formMessage: "Message", formSend: "Send via WhatsApp", formSendEmail: "Send by email instead",
    openPhoto: "Open photo", mapTitle: "Map", msgHello: "Hello", msgName: "Name", msgSubject: "Tour enquiry",
    whatsappMessage: "Hello {name}! I found you on your website and would like to ask about your tours.",
    tourWhatsappMessage: "Hello {business}! I'm interested in the \"{tour}\" tour. Is it available on my dates?"
  }
};
