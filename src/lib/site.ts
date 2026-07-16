export const site = {
  name: "StylesBy Nae Rentals",
  shortName: "StylesBy Nae",
  phone: "(912) 805-8724",
  phoneHref: "tel:+19128058724",
  email: "stylesbynaerentals@gmail.com", // placeholder — confirm with client
  address: "Savannah, GA", // appointment/message-based, no public storefront
  mapsHref: "https://maps.google.com/?q=Savannah,+GA",
  hours: "Message or call anytime to check availability",
  tagline: "Affordable rental cars in Savannah, GA — book now, no dealership runaround.",
  serving: "Affordable daily & weekly car rentals across Savannah, GA",
  city: "Savannah",
  region: "Chatham County", // broader service region, used in narrative copy
  license: "", // leave blank — no license/cert info provided

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Affordable Rides · Booked by Message", // only shown in wordmark mode
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Savannah's affordable rental car connection — book now",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Affordable, reliable rental cars for Savannah, GA — daily and weekly rentals booked directly by message or text, no dealership lot and no long counter lines.",
  footerVisitLine: "Message-based booking — no storefront",
  footerAreaSuffix: "and surrounding Chatham County, Georgia communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Need a car today?",
  ctaHeadingAccent: "We've probably got one.",
  ctaSub:
    "Text or call to check what's available, confirm your dates, and get the keys in hand — no long paperwork, no dealership runaround.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "car" as "droplets" | "paintroller" | "wrench" | "flame" | "car",
    greeting: "Hey there! 👋 Welcome to StylesBy Nae Rentals. What can we help you find?",
    quick: [
      { key: "stock", label: "🚗 Check car availability" },
      { key: "account", label: "📅 Book a rental" },
      { key: "order", label: "💵 Pricing & deposit" },
      { key: "visit", label: "📍 Pickup & area" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      stock: "Check car availability",
      account: "Book a rental",
      order: "Pricing & deposit",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what dates do you need the car, and how many days?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "StylesBy Nae Rentals | Affordable Rental Cars in Savannah, GA",
      description:
        "StylesBy Nae Rentals offers affordable daily and weekly rental cars in Savannah, GA. Book by message or call (912) 805-8724 — no dealership lines, no long paperwork.",
      keywords: [
        "rental car Savannah GA",
        "affordable rental car Savannah",
        "cheap car rental Savannah GA",
        "weekly car rental Savannah",
        "daily car rental Chatham County",
        "book a rental car Savannah",
        "no credit card rental car Savannah",
        "local car rental Savannah GA",
      ],
    },
    services: {
      title: "Rentals | StylesBy Nae Rentals — Daily & Weekly Cars in Savannah, GA",
      description:
        "Daily rentals, weekly rentals, and flexible pickup for Savannah, GA renters. Affordable rates, easy booking by message. Call (912) 805-8724.",
    },
    contact: {
      title: "Contact | StylesBy Nae Rentals — Savannah, GA",
      description:
        "Text or call (912) 805-8724 to check availability and book your rental car in Savannah, GA. Message-based booking, no storefront visit required.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Rentals", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/100051303647173", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Savannah,+GA", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Daily Rental",
  "Weekly Rental",
  "Long-Term / Monthly Rental",
  "Airport Pickup",
  "Extend a Current Rental",
  "Pricing Question",
  "Something Else",
];
export const contactFormButtonLabel = "Check Availability";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Daily Rentals", icon: "wrench" },
  { label: "Weekly Rentals", icon: "gauge" },
  { label: "Flexible Pickup", icon: "showerhead" },
  { label: "Easy Message Booking", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "Dealership rental counters with hour-long waits",
  "Sky-high daily rates from the big national chains",
  "Getting turned away over a credit check or deposit hold",
  "Confusing fine print and surprise fees at pickup",
  "No car available on short notice for a weekend trip",
  "Being stuck without a ride while your own car's in the shop",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "handshake",
    title: "Book Directly, No Middleman",
    desc: "Message or call and deal straight with us — no call center, no third-party app holding your money.",
  },
  {
    icon: "wrench",
    title: "Affordable, Straightforward Rates",
    desc: "Clear daily and weekly pricing before you book — no hidden fees sprung on you at pickup.",
  },
  {
    icon: "store",
    title: "Fast, Flexible Booking",
    desc: "Need a car today or this weekend? Send a message and we'll confirm what's available right now.",
  },
  {
    icon: "warehouse",
    title: "Local & Easy to Reach",
    desc: "A Savannah-based rental connection — real answers by text or call, not an automated hotline.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Clean, reliable cars ready for daily or weekly rental",
  "Upfront pricing before you book — no surprise fees",
  "Fast confirmation by text or call",
  "Flexible pickup times that work around your schedule",
  "Friendly, direct communication — no automated runaround",
];

// Honest trust strip
export const trustBadges = [
  "Affordable Rates",
  "Upfront Pricing",
  "Fast Confirmation",
  "Message-Based Booking",
  "Daily & Weekly Terms",
  "Local & Responsive",
];

// What We Offer (image cards)
export const services = [
  {
    title: "Daily Rentals",
    desc: "Need a car for a day or two — an appointment, a trip to the airport, a car in the shop? Book fast and get moving.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Weekly Rentals",
    desc: "Visiting Savannah for a week, or between cars for a while? Weekly rates keep it affordable for longer stays.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Clean, Ready-to-Go Cars",
    desc: "Every car is cleaned and checked before handoff — no surprises when you get behind the wheel.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Flexible Pickup & Drop-Off",
    desc: "We work around your schedule for pickup and return — mornings, evenings, or whatever fits your plans.",
    img: "/images/tools.jpg",
  },
  {
    title: "Simple Booking by Message",
    desc: "Send a message with your dates and we'll confirm availability, pricing, and pickup details fast.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Extensions & Long-Term Rentals",
    desc: "Need the car a few more days, or looking at a longer-term rental? Just reach out and we'll work it out.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Straight Talk, No Runaround",
    desc: "You deal directly with us by message or call — no hold music, no automated system standing between you and an answer.",
  },
  {
    title: "Upfront Pricing on Every Rental",
    desc: "You'll know the daily or weekly rate before you book. No surprise charges once you've got the keys.",
  },
  {
    title: "Fast Confirmation",
    desc: "Send your dates and we'll confirm availability quickly — often the same day you reach out.",
  },
  {
    title: "Local & Reliable",
    desc: "A Savannah-based rental connection that customers come back to and recommend to friends.",
  },
];

export const steps = [
  {
    title: "Message or Call",
    desc: "Tell us the dates you need a car and roughly how long — a day, a week, or longer.",
  },
  {
    title: "We Confirm Availability",
    desc: "We check what's ready to go and confirm the rate and pickup details with you directly.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One clear rate before you book — you'll know exactly what to expect at pickup.",
  },
  {
    title: "Pick Up Your Car",
    desc: "Meet up at a time that works for you, do a quick walkthrough, and get the keys.",
  },
  {
    title: "Drive & Return",
    desc: "Use the car for your trip, then return it at the agreed time — simple as that.",
  },
];

export const testimonials = [
  {
    name: "Jasmine T. (placeholder)",
    area: "Savannah, GA",
    text: "Needed a car fast while mine was in the shop. Messaged StylesBy Nae, had a car within a couple hours, and the price was way better than the airport counters.",
  },
  {
    name: "Marcus D. (placeholder)",
    area: "Pooler, GA",
    text: "Booked a weekly rental for a work trip and it was the easiest process — no long forms, just a text back and forth and I had my keys.",
  },
  {
    name: "Renee A. (placeholder)",
    area: "Garden City, GA",
    text: "Straightforward and affordable. No hidden fees like I've dealt with at the big rental chains. Would book again.",
  },
];

export const areas = [
  "Savannah",
  "Pooler",
  "Garden City",
  "Port Wentworth",
  "Bloomingdale",
  "Thunderbolt",
  "Tybee Island",
  "Richmond Hill",
  "Hardeeville",
  "Bluffton",
  "Rincon",
  "Guyton",
  "Vernonburg",
  "Wilmington Island",
];

export const faqs = [
  {
    q: "How do I book a rental car?",
    a: "Just message or text (912) 805-8724 with the dates you need a car. We'll confirm what's available, the rate, and pickup details directly with you.",
  },
  {
    q: "Do you offer daily and weekly rentals?",
    a: "Yes — both. Daily rentals for short trips or while your car's in the shop, and weekly rates for longer stays or in-between-cars situations.",
  },
  {
    q: "Is pricing upfront?",
    a: "Always. You'll know the rate before you book — no surprise fees once you've got the keys.",
  },
  {
    q: "Where do I pick up the car?",
    a: "Pickup and drop-off are arranged directly with you around your schedule in the Savannah, GA area — just let us know what works best.",
  },
  {
    q: "Can I extend my rental?",
    a: "Yes — just message us before your return date and we'll work out extending your rental if a car's available.",
  },
  {
    q: "Do you require a big deposit or credit check?",
    a: "We keep the process simple and straightforward — message us with your situation and we'll walk you through exactly what's needed to book.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in Savannah, GA and serve the surrounding Chatham County area, including Pooler, Garden City, Port Wentworth, and nearby communities.",
  },
  {
    q: "How fast can I get a car?",
    a: "Often the same day — message us your dates and we'll let you know what's available right now.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Quick, easy handoff" },
  { img: "/images/pipes.jpg", title: "Reliable rides, ready to go" },
  { img: "/images/fixtures.jpg", title: "Clean, comfortable interiors" },
  { img: "/images/tools.jpg", title: "Detail you can feel" },
  { img: "/images/fittings.jpg", title: "Rentals for every trip" },
  { img: "/images/faucet.jpg", title: "Comfortable long-distance rides" },
  { img: "/images/commercial.jpg", title: "Flexible pickup, any schedule" },
  { img: "/images/home.jpg", title: "Savannah's affordable rental connection" },
];
