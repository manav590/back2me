/* ------------------------------------------------------------------ */
/*  Back2Me mock data — swap for a real API without touching the UI    */
/* ------------------------------------------------------------------ */

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  tint: string;
};

export const collections: Collection[] = [
  { slug: "essentials", name: "Essentials", tagline: "Six sizes. Every daily object.", tint: "#7C8CFF" },
  { slug: "matte-black", name: "Matte Black", tagline: "Invisible until it matters.", tint: "#2A2F3A" },
  { slug: "transparent", name: "Transparent", tagline: "Protection you can see through.", tint: "#9BB0C4" },
  { slug: "sport", name: "Sport", tagline: "Sweat-proof. Drop-proof. Trail-proof.", tint: "#4ADE9E" },
  { slug: "luggage-xl", name: "Luggage XL", tagline: "Built for baggage carousels.", tint: "#FFB25E" },
];

export type Product = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  compareAt?: number;
  count: number;
  sizes: string[];
  fits: string[];
  description: string;
  material: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "starter-pack",
    name: "Starter Pack",
    collection: "essentials",
    price: 799,
    compareAt: 999,
    count: 6,
    sizes: ["S ×2", "M ×2", "L ×2"],
    fits: ["Earbuds", "Keys", "Wallet", "Bottle", "Laptop"],
    description:
      "Six precision-cut stickers in three sizes. Enough to protect everything you carry out the door each morning.",
    material: "UV-stable vinyl · 3M adhesive · waterproof laminate",
    badge: "Most popular",
  },
  {
    slug: "matte-black-pack",
    name: "Matte Black Pack",
    collection: "matte-black",
    price: 899,
    count: 6,
    sizes: ["S ×2", "M ×2", "L ×2"],
    fits: ["Laptop", "Camera", "Headphones"],
    description:
      "Deep matte finish with a low-contrast code that still scans instantly. For gear that deserves stealth.",
    material: "Matte vinyl · anti-glare laminate · 3M adhesive",
  },
  {
    slug: "transparent-pack",
    name: "Transparent Pack",
    collection: "transparent",
    price: 899,
    count: 6,
    sizes: ["S ×3", "M ×3"],
    fits: ["Bottle", "Phone case", "E-reader"],
    description:
      "Clear film, crisp code. Protects without changing how your things look.",
    material: "Optically clear PET · residue-free adhesive",
  },
  {
    slug: "sport-pack",
    name: "Sport Pack",
    collection: "sport",
    price: 999,
    count: 8,
    sizes: ["S ×4", "M ×4"],
    fits: ["Helmet", "Bike frame", "Gym bottle", "Board"],
    description:
      "Extra-aggressive adhesive and a flexible laminate that survives rain, mud, sweat and the occasional crash.",
    material: "Flex vinyl · marine-grade laminate · high-tack adhesive",
    badge: "New",
  },
  {
    slug: "luggage-xl-pack",
    name: "Luggage XL Pack",
    collection: "luggage-xl",
    price: 1099,
    count: 4,
    sizes: ["XL ×4"],
    fits: ["Suitcase", "Duffel", "Instrument case"],
    description:
      "Oversized codes that scan from a distance — designed for carousels, overhead bins and lost-luggage rooms.",
    material: "Heavy-duty vinyl · abrasion shield · 3M VHB adhesive",
  },
  {
    slug: "family-bundle",
    name: "Family Bundle",
    collection: "essentials",
    price: 1999,
    compareAt: 2599,
    count: 18,
    sizes: ["S ×6", "M ×6", "L ×4", "XL ×2"],
    fits: ["Everything the whole house loses"],
    description:
      "Eighteen stickers, four sizes, one shared dashboard. School bags, remotes, chargers, grandad's glasses case.",
    material: "UV-stable vinyl · 3M adhesive · waterproof laminate",
    badge: "Best value",
  },
];

/* ------------------------------------------------------------------ */

export type ItemStatus = "protected" | "lost" | "unregistered";

export type Item = {
  id: string;
  stickerId: string;
  name: string;
  category: string;
  emoji: string;
  status: ItemStatus;
  scans: number;
  lastScan?: string;
  reward?: number;
  registered: string;
};

export const items: Item[] = [
  { id: "itm_1", stickerId: "B2M-7F4K-2Q9X", name: "AirPods Pro", category: "Earbuds", emoji: "🎧", status: "protected", scans: 3, lastScan: "Today, 19:15", registered: "Jan 12, 2026" },
  { id: "itm_2", stickerId: "B2M-9D2L-8M1C", name: "MacBook Air", category: "Laptop", emoji: "💻", status: "protected", scans: 0, registered: "Jan 12, 2026" },
  { id: "itm_3", stickerId: "B2M-3H8V-5T2N", name: "House keys", category: "Keys", emoji: "🔑", status: "lost", scans: 1, lastScan: "Yesterday, 08:42", reward: 500, registered: "Feb 03, 2026" },
  { id: "itm_4", stickerId: "B2M-6R1P-4W7J", name: "Hydro flask", category: "Bottle", emoji: "🥤", status: "protected", scans: 1, lastScan: "Jun 28, 14:20", registered: "Mar 21, 2026" },
  { id: "itm_5", stickerId: "B2M-2X9B-7K3F", name: "Fuji X100V", category: "Camera", emoji: "📷", status: "protected", scans: 0, registered: "May 02, 2026" },
];

export type Scan = {
  id: string;
  itemId: string;
  itemName: string;
  time: string;
  date: string;
  area: string;
  coords: string;
  action: "viewed" | "notified" | "messaged" | "location";
};

export const scans: Scan[] = [
  { id: "s1", itemId: "itm_1", itemName: "AirPods Pro", time: "19:15", date: "Today", area: "Near Café Solstice, Golaghat", coords: "26.5108°N 93.9701°E", action: "notified" },
  { id: "s2", itemId: "itm_1", itemName: "AirPods Pro", time: "19:16", date: "Today", area: "Near Café Solstice, Golaghat", coords: "26.5108°N 93.9701°E", action: "messaged" },
  { id: "s3", itemId: "itm_3", itemName: "House keys", time: "08:42", date: "Yesterday", area: "AT Road, Ward 4", coords: "26.5052°N 93.9633°E", action: "viewed" },
  { id: "s4", itemId: "itm_4", itemName: "Hydro flask", time: "14:20", date: "Jun 28", area: "District Sports Complex", coords: "26.5140°N 93.9755°E", action: "location" },
  { id: "s5", itemId: "itm_1", itemName: "AirPods Pro", time: "11:03", date: "Jun 14", area: "Railway Station Rd", coords: "26.5121°N 93.9689°E", action: "viewed" },
];

export type Message = {
  id: string;
  from: "finder" | "owner";
  text: string;
  time: string;
};

export type Thread = {
  id: string;
  itemId: string;
  itemName: string;
  emoji: string;
  preview: string;
  time: string;
  unread: boolean;
  messages: Message[];
};

export const threads: Thread[] = [
  {
    id: "th_1",
    itemId: "itm_1",
    itemName: "AirPods Pro",
    emoji: "🎧",
    preview: "I'll leave them with the barista at the counter.",
    time: "19:16",
    unread: true,
    messages: [
      { id: "m1", from: "finder", text: "Hi! I found your earbuds on a table at Café Solstice.", time: "19:16" },
      { id: "m2", from: "finder", text: "I'll leave them with the barista at the counter.", time: "19:17" },
      { id: "m3", from: "owner", text: "Thank you so much — I'm five minutes away!", time: "19:19" },
    ],
  },
  {
    id: "th_2",
    itemId: "itm_4",
    itemName: "Hydro flask",
    emoji: "🥤",
    preview: "Left it at the front desk of the sports complex.",
    time: "Jun 28",
    unread: false,
    messages: [
      { id: "m1", from: "finder", text: "Found your bottle courtside. Left it at the front desk of the sports complex.", time: "14:22" },
      { id: "m2", from: "owner", text: "You're a legend. Thank you!", time: "15:01" },
    ],
  },
];

export type Order = {
  id: string;
  date: string;
  itemsLabel: string;
  total: number;
  status: "paid" | "printed" | "shipped" | "delivered";
};

export const orders: Order[] = [
  { id: "#1042", date: "Jul 01, 2026", itemsLabel: "Sport Pack ×1", total: 999, status: "shipped" },
  { id: "#0981", date: "May 02, 2026", itemsLabel: "Matte Black Pack ×1", total: 899, status: "delivered" },
  { id: "#0873", date: "Jan 12, 2026", itemsLabel: "Starter Pack ×1", total: 799, status: "delivered" },
];

/* ---------------------------- admin ------------------------------- */

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Plus" | "Family";
  itemCount: number;
  joined: string;
  status: "active" | "suspended";
};

export const adminUsers: AdminUser[] = [
  { id: "u_01", name: "Ana Deshmukh", email: "ana@example.com", plan: "Plus", itemCount: 5, joined: "Jan 2026", status: "active" },
  { id: "u_02", name: "Rohan Baruah", email: "rohan@example.com", plan: "Family", itemCount: 14, joined: "Feb 2026", status: "active" },
  { id: "u_03", name: "Mia Chen", email: "mia@example.com", plan: "Free", itemCount: 2, joined: "Mar 2026", status: "active" },
  { id: "u_04", name: "Dev Kapoor", email: "dev@example.com", plan: "Plus", itemCount: 7, joined: "Mar 2026", status: "suspended" },
  { id: "u_05", name: "Sofia Reyes", email: "sofia@example.com", plan: "Free", itemCount: 1, joined: "Apr 2026", status: "active" },
  { id: "u_06", name: "Arjun Nair", email: "arjun@example.com", plan: "Family", itemCount: 11, joined: "May 2026", status: "active" },
];

export type AdminOrder = Order & { customer: string };

export const adminOrders: AdminOrder[] = [
  { id: "#1044", customer: "Sofia Reyes", date: "Jul 06", itemsLabel: "Starter Pack ×1", total: 799, status: "paid" },
  { id: "#1043", customer: "Arjun Nair", date: "Jul 05", itemsLabel: "Family Bundle ×1", total: 1999, status: "printed" },
  { id: "#1042", customer: "Ana Deshmukh", date: "Jul 01", itemsLabel: "Sport Pack ×1", total: 999, status: "shipped" },
  { id: "#1041", customer: "Mia Chen", date: "Jun 30", itemsLabel: "Transparent Pack ×2", total: 1798, status: "shipped" },
  { id: "#1040", customer: "Rohan Baruah", date: "Jun 29", itemsLabel: "Luggage XL ×1", total: 1099, status: "delivered" },
];

export type QRBatch = {
  id: string;
  collection: string;
  size: number;
  assigned: number;
  active: number;
  created: string;
  status: "printing" | "live" | "archived";
};

export const qrBatches: QRBatch[] = [
  { id: "BATCH-2026-014", collection: "Essentials", size: 5000, assigned: 3812, active: 3540, created: "Jun 20, 2026", status: "live" },
  { id: "BATCH-2026-013", collection: "Sport", size: 2500, assigned: 2500, active: 2311, created: "Jun 02, 2026", status: "live" },
  { id: "BATCH-2026-012", collection: "Matte Black", size: 2500, assigned: 1204, active: 1180, created: "May 15, 2026", status: "live" },
  { id: "BATCH-2026-011", collection: "Luggage XL", size: 1000, assigned: 988, active: 940, created: "Apr 28, 2026", status: "printing" },
  { id: "BATCH-2026-010", collection: "Essentials", size: 5000, assigned: 5000, active: 4620, created: "Mar 10, 2026", status: "archived" },
];

export const scanSeries = [
  { month: "Jan", scans: 420, returns: 310 },
  { month: "Feb", scans: 690, returns: 512 },
  { month: "Mar", scans: 980, returns: 741 },
  { month: "Apr", scans: 1310, returns: 1002 },
  { month: "May", scans: 1720, returns: 1355 },
  { month: "Jun", scans: 2140, returns: 1704 },
  { month: "Jul", scans: 640, returns: 512 },
];

export const testimonials = [
  { quote: "Left my earbuds at a café. Got them back in 41 minutes. I didn't even know they were gone yet.", name: "Ana D.", role: "Product designer" },
  { quote: "A stranger scanned my daughter's school bag and messaged us within the hour. No app, no account, nothing.", name: "Rohan B.", role: "Parent of two" },
  { quote: "My camera came back from a festival. A festival. I still don't fully believe it.", name: "Mia C.", role: "Photographer" },
  { quote: "AirTags need batteries and pairing. This is a sticker. My whole kit is covered for less than one tracker.", name: "Dev K.", role: "Cyclist" },
  { quote: "The finder never saw my number, and I never saw theirs. Exactly how it should work.", name: "Sofia R.", role: "Privacy engineer" },
  { quote: "Suitcase went to the wrong carousel. Someone scanned the XL sticker before the airline even called.", name: "Arjun N.", role: "Consultant" },
];

export const faqs = [
  { q: "Does the finder need an app?", a: "No. Any smartphone camera opens the code straight into a secure webpage. No download, no account, no friction — because friction is how items stay lost." },
  { q: "Is my personal information visible?", a: "Never. The finder sees only what you choose — a first name at most. Messages travel through Back2Me relay, so phone numbers and emails are never exchanged." },
  { q: "How do I know where my item was scanned?", a: "Each scan notifies you instantly with the time and approximate area. If the finder chooses to share precise location, you'll see that too — sharing is always their explicit choice." },
  { q: "What if my sticker gets wet or scratched?", a: "Every sticker is waterproof, UV-stable vinyl with a protective laminate and 3M adhesive. QR codes also carry error correction — up to 30% of the code can be damaged and still scan." },
  { q: "Do stickers need batteries or Bluetooth?", a: "No batteries, no pairing, no range limits. A Back2Me sticker works anywhere in the world, on any phone, forever." },
  { q: "Can I offer a reward?", a: "Yes. Turn on Lost Mode and set an optional reward — finders see it the moment they scan. Most items come back without one; kindness scales surprisingly well." },
  { q: "What happens if I sell or gift an item?", a: "Release the sticker from your dashboard and the new owner can register it to their own account in under a minute." },
];
