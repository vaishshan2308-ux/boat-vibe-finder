export const officialLinks = {
  home: "https://www.boat-lifestyle.com/",
  earbuds: "https://www.boat-lifestyle.com/collections/true-wireless-earbuds",
  noiseCancellingEarbuds: "https://www.boat-lifestyle.com/collections/noise-cancellation-earbuds",
  headphones: "https://www.boat-lifestyle.com/collections/wired-and-wireless-headphones",
  neckbands: "https://www.boat-lifestyle.com/collections/bluetooth-neckbands",
  speakers: "https://www.boat-lifestyle.com/collections/wireless-speakers",
  smartwatches: "https://www.boat-lifestyle.com/collections/bluetooth-calling-smartwatches",
  soundbars: "https://www.boat-lifestyle.com/collections/home-audio",
  store: "https://www.boat-lifestyle.com/pages/find-store",
  support: "https://support.boat-lifestyle.com/",
  returns: "https://www.boat-lifestyle.com/pages/return-policy",
  service: "https://www.boat-lifestyle.com/pages/service-center-list",
  orders: "https://www.boat-lifestyle.com/pages/manage-your-orders",
  about: "https://www.boat-lifestyle.com/pages/who-are-we",
  news: "https://www.boat-lifestyle.com/blogs/news",
} as const;

export const categoryCards = [
  { label: "True Wireless Earbuds", href: officialLinks.earbuds, icon: "earbuds" },
  { label: "Headphones", href: officialLinks.headphones, icon: "headphones" },
  { label: "Neckbands", href: officialLinks.neckbands, icon: "neckbands" },
  { label: "Bluetooth Speakers", href: officialLinks.speakers, icon: "speakers" },
  { label: "Smartwatches", href: officialLinks.smartwatches, icon: "smartwatches" },
  { label: "Soundbars", href: officialLinks.soundbars, icon: "soundbars" },
] as const;

export type BudgetTier = 1000 | 1500 | 2000;

export const budgetOptions: { label: string; value: BudgetTier }[] = [
  { label: "Under ₹1,000", value: 1000 },
  { label: "Under ₹1,500", value: 1500 },
  { label: "Under ₹2,000", value: 2000 },
];

// TODO: These are editable sample slots, not verified products or prices. Replace every name,
// feature, image, price, and budget tier with current details from the official product pages.
export const earbudProducts = [
  { id: "earbud-slot-01", name: "Airdopes pick 01 — TODO", feature: "Key feature — TODO", price: "From ₹[PRICE]", budgetTier: 1000 as const },
  { id: "earbud-slot-02", name: "Airdopes pick 02 — TODO", feature: "Key feature — TODO", price: "From ₹[PRICE]", budgetTier: 1000 as const },
  { id: "earbud-slot-03", name: "Airdopes pick 03 — TODO", feature: "Key feature — TODO", price: "From ₹[PRICE]", budgetTier: 1500 as const },
  { id: "earbud-slot-04", name: "Airdopes pick 04 — TODO", feature: "Key feature — TODO", price: "From ₹[PRICE]", budgetTier: 1500 as const },
  { id: "earbud-slot-05", name: "Airdopes pick 05 — TODO", feature: "Key feature — TODO", price: "From ₹[PRICE]", budgetTier: 2000 as const },
  { id: "earbud-slot-06", name: "Airdopes pick 06 — TODO", feature: "Key feature — TODO", price: "From ₹[PRICE]", budgetTier: 2000 as const },
] satisfies { id: string; name: string; feature: string; price: string; budgetTier: BudgetTier }[];

export const exploreTiles = [
  {
    title: "Headphones",
    benefit: "Explore boAt headphones, including wireless headphones with mic.",
    price: "From ₹[PRICE]",
    href: officialLinks.headphones,
    image: "headphones",
  },
  {
    title: "Bluetooth Speakers",
    benefit: "Find the best Bluetooth speaker for your room or weekend plans.",
    price: "From ₹[PRICE]",
    href: officialLinks.speakers,
    image: "speakers",
  },
  {
    title: "Neckbands",
    benefit: "A boAt neckband keeps everyday listening close and simple.",
    price: "From ₹[PRICE]",
    href: officialLinks.neckbands,
    image: "neckbands",
  },
  {
    title: "Smartwatches",
    benefit: "Compare a boAt smartwatch under ₹2,000 for everyday moves.",
    price: "From ₹[PRICE]",
    href: officialLinks.smartwatches,
    image: "smartwatches",
  },
] as const;

export const comparisonRows = [
  { category: "Earbuds", bestFor: "Pocketable personal listening", typicalUse: "Commutes, calls, workouts", start: "boAt Airdopes" },
  { category: "Headphones", bestFor: "Over-ear comfort", typicalUse: "Travel, study, long sessions", start: "Wireless headphones" },
  { category: "Neckbands", bestFor: "Easy all-day wear", typicalUse: "Calls, daily travel", start: "boAt neckbands" },
  { category: "Speakers", bestFor: "Shared, room-filling sound", typicalUse: "Home, hangouts, outdoors", start: "boAt Bluetooth speakers" },
  { category: "Smartwatches", bestFor: "Wrist-based everyday features", typicalUse: "Movement, alerts, calls", start: "boAt smartwatches" },
] as const;

export const quickFacts = [
  { label: "Brand", value: "boAt" },
  { label: "Product range", value: "Earbuds, headphones, speakers, smartwatches" },
  { label: "Where to buy", value: "boat-lifestyle.com", href: officialLinks.home },
  { label: "Warranty & support", value: "Official support portal", href: officialLinks.support },
  { label: "Store finder", value: "Official store locator", href: officialLinks.store },
] as const;

export const trustLinks = [
  { label: "Buy from the official site", href: officialLinks.home, icon: "store" },
  { label: "Warranty & Support", href: officialLinks.support, icon: "shield" },
  { label: "Return Policy", href: officialLinks.returns, icon: "return" },
  { label: "Service Centers", href: officialLinks.service, icon: "map" },
] as const;

// TODO: Paste current star ratings and review counts from official product pages. Do not add quotes.
export const reviewSlots = [
  { label: "boAt earbuds review", rating: "Rating: TODO", count: "Review count: TODO", href: officialLinks.earbuds },
  { label: "Headphones", rating: "Rating: TODO", count: "Review count: TODO", href: officialLinks.headphones },
  { label: "Smartwatches", rating: "Rating: TODO", count: "Review count: TODO", href: officialLinks.smartwatches },
] as const;

export const faqs = [
  {
    question: "What are boAt Airdopes?",
    answer:
      "boAt Airdopes are boAt's true wireless (TWS) earbuds, with no wire between the buds or to your phone. The range runs from everyday budget pairs to models with noise cancellation, long playback and call mics. You can browse the full range on boat-lifestyle.com.",
  },
  {
    question: "Are boAt earbuds good or bad?",
    answer:
      "boAt earbuds are budget-friendly true wireless earbuds made for everyday music, calls and gaming. Online opinions are mixed: many buyers praise the value, battery and calling features, while some report sound or connectivity issues on certain models. Check a model's ratings and buy from the official site for warranty cover.",
  },
  {
    question: "Which is better, boAt or Noise?",
    answer:
      "It depends on what you need, not the brand name. Compare two models at the same budget on playback time, call mic quality, noise cancellation and warranty, then pick the one with the features you will use daily. boAt's product pages list these specs side by side.",
  },
  {
    question: "Which is best, ENC or ANC?",
    answer:
      "ANC (active noise cancellation) reduces the outside noise you hear, which suits commutes and travel. ENC (environmental noise cancellation) cleans up your voice on calls by cutting background noise at the mic, and boAt's ENx technology is aimed at call clarity. Pick ANC for music in noisy places, ENC-style mics if you take many calls.",
  },
  {
    question: "Which boAt earbuds are best?",
    answer:
      "It depends on your priority. For long playback, boAt lists Airdopes 311 Pro at up to 50 hours and Airdopes 141 at 42 hours, and Airdopes 800 has 4 mics with AI ENx for calls. Check each product page for the current price and specs before you choose.",
  },
] as const;

export const footerGroups = [
  {
    label: "Shop",
    links: [
      { label: "True Wireless Earbuds", href: officialLinks.earbuds },
      { label: "Headphones", href: officialLinks.headphones },
      { label: "Wireless Speakers", href: officialLinks.speakers },
      { label: "Home Audio", href: officialLinks.soundbars },
      { label: "Smart Watches", href: officialLinks.smartwatches },
    ],
  },
  {
    label: "Help",
    links: [
      { label: "Track Your Order", href: officialLinks.orders },
      { label: "Warranty & Support", href: officialLinks.support },
      { label: "Return Policy", href: officialLinks.returns },
      { label: "Service Centers", href: officialLinks.service },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About boAt", href: officialLinks.about },
      { label: "News", href: officialLinks.news },
    ],
  },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/boat.nirvana/", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/boat.lifestyle", icon: "facebook" },
  { label: "X", href: "https://x.com/RockWithboAt", icon: "x" },
  { label: "YouTube", href: "https://youtube.com/@boat-lifestyle?si=rqjvNa_aAZfsM8NZ", icon: "youtube" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/boat-lifestyle/", icon: "linkedin" },
] as const;