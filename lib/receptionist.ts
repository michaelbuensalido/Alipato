// Ember AI receptionist packages. Source of truth: the receptionist workshop's data/packages.md.
// Keep prices here in step with that file.
export type ReceptionistTier = {
  id: "spark" | "flame" | "blaze";
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  monthly: number;
  setup: number;
  minutes: number;
  extraMinute: number;
  badge?: string;
  intro: string;
  features: string[];
  goodFit: string;
};

export const tiers: ReceptionistTier[] = [
  {
    id: "spark",
    name: "Spark",
    tagline: "Never miss a call",
    image: "/images/receptionist/spark.jpg",
    imageAlt: "A carinderia cook with her hands full while a phone on the counter lights up with a call",
    monthly: 4999,
    setup: 9999,
    minutes: 300,
    extraMinute: 15,
    intro: "Ember picks up every call and chat, answers questions and takes messages.",
    features: [
      "Answers every call and website chat, 24/7, many at once",
      "Knows your services, prices, hours and location",
      "Takes messages and sends you a summary",
      "After-hours mode",
      "English replies, understands Tagalog and Taglish",
    ],
    goodFit: "Restaurants, small salons, gyms, shops",
  },
  {
    id: "flame",
    name: "Flame",
    tagline: "Books for you",
    image: "/images/receptionist/flame.jpg",
    imageAlt: "A hairstylist with a client while a tablet shows a new booking on the calendar",
    monthly: 8999,
    setup: 14999,
    minutes: 500,
    extraMinute: 15,
    badge: "Most booked",
    intro: "Everything in Spark, and Ember fills your calendar while you work.",
    features: [
      "Everything in Spark",
      "Checks your real calendar for open slots",
      "Books appointments and sends the invite",
      "Reschedules and cancels on request",
      "Confirms every detail before booking",
    ],
    goodFit: "Salons and barbers, clinics, auto shops, vets, spas",
  },
  {
    id: "blaze",
    name: "Blaze",
    tagline: "Front desk, fully handled",
    image: "/images/receptionist/blaze.jpg",
    imageAlt: "A dental clinic manager reviewing a call report on her laptop at the front desk",
    monthly: 14999,
    setup: 24999,
    minutes: 1000,
    extraMinute: 14,
    intro: "Everything in Flame, connected to your team and your tools.",
    features: [
      "Everything in Flame",
      "Logs every caller into your CRM or Google Sheets",
      "Transfers urgent calls to your staff",
      "Custom connections to your own systems",
      "Monthly call report",
    ],
    goodFit: "Dental, law firms, med spas, real estate, aircon and home services",
  },
];

export const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;
