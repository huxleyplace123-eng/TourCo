import { activities } from "./data.js";
// TicoWild — places & deals data. Real Costa Rica spots gathered from current
// travel guides (mytanfeet, Two Weeks in CR, Costa Rica Vibes, Tamaluxury,
// Native's Way, Costa Rica Happy Hour, Costa Rica Travel Blog). Beaches, bars/
// nightlife, and verified deals — each tagged so the concierge can answer in
// context, not dump a directory.

// ── BEACHES ──────────────────────────────────────────────────────────────────
export const beaches = [
  { id: "b1", name: "Playa Manuel Antonio", region: "Manuel Antonio", tags: ["swimming", "family", "wildlife", "calm"], blurb: "Postcard-perfect: calm blue water, white sand, palms. Inside the national park — sloths, monkeys and iguanas right on the beach.", tip: "Go early; the park has a daily entry limit and closes some days." },
  { id: "b2", name: "Playa Espadilla", region: "Manuel Antonio", tags: ["swimming", "sunset", "surf-beginner", "lively"], blurb: "The long public beach outside the park — great for a swim, boogie-boarding and sunset. Lively with vendors and beach bars.", tip: "Watch for rip currents; swim near other people." },
  { id: "b3", name: "Playa Uvita (Whale's Tail)", region: "Uvita", tags: ["sunset", "iconic", "family", "low-tide"], blurb: "Soft dark sand and the famous whale-tail sandbar — walk out ~1.25 miles to the tip at low tide. Stunning Pacific sunsets.", tip: "Only walkable at low tide — check the tide chart before you go." },
  { id: "b4", name: "Playa Dominical", region: "Dominical", tags: ["surf", "sunset", "laid-back"], blurb: "Serious surfers' beach — big, high-quality waves and killer sunsets. Not the prettiest sand, but the best vibe for wave-riders.", tip: "Strong currents — for confident swimmers/surfers; take a lesson first." },
  { id: "b5", name: "Playa Tamarindo", region: "Tamarindo", tags: ["surf-beginner", "lively", "sunset", "nightlife"], blurb: "Lively surf-town beach with gentle breaks for learning, beach bars, and a laid-back party vibe. Great sunsets.", tip: "Best beginner surf in the morning when it's calmer." },
  { id: "b6", name: "Playa Conchal", region: "Guanacaste", tags: ["swimming", "snorkel", "calm", "scenic"], blurb: "Made of crushed shells instead of sand, with clear turquoise water — one of the most beautiful (and calm) beaches in the country.", tip: "Bring water shoes; the 'sand' is coarse shell." },
  { id: "b7", name: "Playa Jacó", region: "Jacó", tags: ["surf-beginner", "lively", "nightlife", "sunset"], blurb: "Long grey-sand beach with reliable waves for learning and Costa Rica's biggest nightlife scene steps away.", tip: "Party central on weekends Dec–Apr — book quieter nights midweek." },
  { id: "b8", name: "Playa Biesanz", region: "Manuel Antonio", tags: ["snorkel", "calm", "hidden", "family"], blurb: "A small, sheltered cove down a jungle path — calm, clear water perfect for snorkeling and a quiet swim away from crowds.", tip: "A local 'hidden gem' — arrive early to beat the small crowd." },
];

export const BEACH_TAGS = [
  { key: "swimming", label: "Great for swimming 🏊" },
  { key: "surf", label: "Serious surf 🏄" },
  { key: "surf-beginner", label: "Beginner surf 🌊" },
  { key: "snorkel", label: "Snorkeling 🤿" },
  { key: "family", label: "Family-friendly 👨‍👩‍👧" },
  { key: "sunset", label: "Best sunsets 🌅" },
  { key: "hidden", label: "Hidden gems 🌴" },
  { key: "nightlife", label: "Near nightlife 🍹" },
];

// ── BARS & NIGHTLIFE ─────────────────────────────────────────────────────────
export const bars = [
  { id: "n1", name: "El Avión", region: "Manuel Antonio", type: "Bar · Views", tags: ["sunset", "view", "iconic"], happy: null, blurb: "Drinks inside & around a real cargo plane, high over the Pacific — the most iconic sundowner in Manuel Antonio." },
  { id: "n2", name: "El Lagarto", region: "Manuel Antonio", type: "Grill · Bar", tags: ["sunset", "view", "deal"], happy: "2x1 drinks at sunset", blurb: "Open-fire grill and sunset ocean views with a 2-for-1 drinks happy hour." },
  { id: "n3", name: "Barba Roja", region: "Manuel Antonio", type: "Bar · Restaurant", tags: ["sunset", "view", "classic"], happy: "Sunset happy hour", blurb: "A Manuel Antonio tradition since 1975 — hillside views, cocktails, and live nights." },
  { id: "n4", name: "El Patio de Café Milagro", region: "Manuel Antonio", type: "Café · Bar", tags: ["live-music", "deal", "coffee"], happy: "Nightly happy hour 4–6pm", blurb: "Craft beers, coffee cocktails and live music most nights with a 4–6pm happy hour." },
  { id: "n5", name: "Pangas Beach Club", region: "Tamarindo", type: "Beach Club", tags: ["sunset", "view", "deal", "romantic"], happy: "Feet-in-sand happy hour 4:30–6:30pm", blurb: "Relaxed beachfront/riverside club — the go-to for a golden-hour drink with your toes in the sand." },
  { id: "n6", name: "Sharky's", region: "Tamarindo", type: "Sports Bar", tags: ["deal", "groups", "sports"], happy: "Imperials half-price 4–6pm daily", blurb: "Lively sports bar — games on, half-price Imperial beers every afternoon. Group-friendly." },
  { id: "n7", name: "El Vaquero", region: "Tamarindo", type: "Brewpub", tags: ["live-music", "groups", "family"], happy: null, blurb: "Beachfront brewpub — family restaurant by day, live music and after-hours by night." },
  { id: "n8", name: "Crazy Monkey Bar", region: "Tamarindo", type: "Beach Bar", tags: ["sunset", "deal", "view"], happy: "Sunset happy hour 5–7pm", blurb: "Beachfront sunset spot with a 5–7pm happy hour and ocean views." },
  { id: "n9", name: "Backyard Bar", region: "Jacó", type: "Bar · Live Music", tags: ["live-music", "deal", "groups", "surf"], happy: "Famous happy hour", blurb: "Jacó legend right on the beach — famous happy hour, live music, and a surf crowd." },
  { id: "n10", name: "Clarita's Beach Bar", region: "Jacó", type: "Beach Bar", tags: ["sunset", "view", "groups"], happy: null, blurb: "Beachfront legend with sunset views — casual food, cold drinks, party energy on weekends." },
  { id: "n11", name: "PuddleFish Brewery", region: "Jacó", type: "Craft Brewery", tags: ["craft-beer", "groups", "casual"], happy: null, blurb: "Craft beer and fish tacos — Jacó's brewery hangout, chill and group-friendly." },
  { id: "n12", name: "Le Loft", region: "Jacó", type: "Nightclub", tags: ["nightclub", "groups", "late"], happy: null, blurb: "Jacó's top nightclub for 10+ years — DJs, dancing, the late-night move for groups." },
];

export const BAR_TAGS = [
  { key: "sunset", label: "Sunset drinks 🌅" },
  { key: "deal", label: "Happy hour 🍻" },
  { key: "live-music", label: "Live music 🎶" },
  { key: "view", label: "Best views 🏝️" },
  { key: "groups", label: "Good for groups 🍹" },
  { key: "nightclub", label: "Dance & late night 🪩" },
  { key: "craft-beer", label: "Craft beer 🍺" },
];

// ── VERIFIED DEALS & PROMO CODES ─────────────────────────────────────────────
// Real, specific Costa Rica savings gathered from current travel sources
// (Costa Rica Guide, Costa Rica Travel Blog, CR Surf, Paradise Catchers,
// mytanfeet). `code` = a real copy-able promo code where one exists; `save` = the
// actual amount. `featured` marks the marquee deal.
// Each deal has an explicit, correct `photo` so the image always matches the
// deal (a car for car rental, a real zipline for ziplines, etc.) — no fuzzy
// category mapping. All URLs verified hotlinkable.
const IMG = (id, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;
export const deals = activities.filter(activity => activity.priceStatus === "published-rate").map(activity => ({
  id: `rate-${activity.id}`, activityId: activity.id, title: activity.title, where: activity.region,
  type: activity.category, tag: ["ATV Tours", "Waterfall Adventures", "Mangrove Tours"].includes(activity.category) ? "nature" : "ocean",
  photo: activity.photo, save: "Published rate", amount: activity.price,
  price: `$${activity.price}`, unit: activity.rateUnit || "person", taxNote: activity.taxNote,
  detail: activity.desc, rateDetails: activity.rateDetails, duration: activity.duration,
}));

export const DEAL_TAGS = [
  { key: "all", label: "All tours" },
  { key: "ocean", label: "Ocean & coast" },
  { key: "nature", label: "Nature & adventure" },
];

// ── FREE & NEARLY-FREE ── huge value most sites never tell you about.
export const freeThings = [
  { id: "f1", title: "Every beach is free", detail: "By law, all of Costa Rica's coastline is public — hundreds of km of Pacific & Caribbean beaches, no charge.", cost: "Free", photo: IMG("photo-1552733407-5d5c46c3bb3b") },
  { id: "f2", title: "Cahuita National Park", detail: "Donation-based entry: 8km of coastal jungle trails with reliable sloth, monkey & bird sightings.", cost: "By donation", photo: IMG("photo-1540573133985-87b6da6d54a9") },
  { id: "f3", title: "Tárcoles crocodile bridge", detail: "Watch massive wild crocodiles sun themselves below the bridge — 90 min from San José, pull over and gawk for free.", cost: "Free", photo: IMG("photo-1605649461784-7d5e4df56c97") },
  { id: "f4", title: "Free hot springs near Arenal", detail: "Locals soak for free in the warm volcanic river (El Choyín) beside the paid resorts — bring water shoes.", cost: "Free", photo: IMG("photo-1476611317561-60117649dd94") },
  { id: "f5", title: "Río Celeste's turquoise river", detail: "Public river access outside the park lets you see the surreal blue water and swim the pools for nothing.", cost: "Free", photo: IMG("photo-1439066615861-d1af74d74000") },
  { id: "f6", title: "Waterfall swimming holes", detail: "Many jungle waterfalls have free natural pools at the base — ask a local (or Rico) for the quiet ones.", cost: "Free", photo: IMG("photo-1620658927695-c33df6fb8130") },
  { id: "f7", title: "Chase the miradores", detail: "Search Google Maps for 'mirador' — free clifftop and mountain viewpoints all over the country.", cost: "Free", photo: IMG("photo-1469474968028-56623f02e42e") },
  { id: "f8", title: "Pacific sunsets", detail: "Year-round ~5:45pm sunsets over the ocean — the best show in the country, and it never charges admission.", cost: "Free", photo: IMG("photo-1494548162494-384bba4ab999") },
  { id: "f9", title: "The weekly feria (farmers market)", detail: "Every town's weekly market: tropical fruit you've never tried, fresh juice and local life for a few colónes.", cost: "Pocket change", photo: IMG("photo-1488459716781-31db52582fe9") },
];

// ── MONEY-SAVING TIPS ── practical, real ways to spend less.
export const moneyTips = [
  { id: "m1", tip: "Eat at 'sodas'", detail: "Filling casado meals for $5–8 at family sodas vs. $15–30 at tourist restaurants." },
  { id: "m2", tip: "Travel green season", detail: "May–Nov brings 30–40% lower accommodation prices and fewer crowds." },
  { id: "m3", tip: "Rent a car, not an SUV", detail: "A regular car is far cheaper and handles most Pacific-coast routes just fine." },
  { id: "m4", tip: "Book through TicoWild", detail: "Published experiences come only from approved partners, and availability is confirmed before you go." },
  { id: "m5", tip: "Bundle your transfers", detail: "One flat price for airport + tour rides beats paying per-ride every time." },
  { id: "m6", tip: "Carry small colón", detail: "USD works, but small local cash gets better prices at sodas and markets." },
];
