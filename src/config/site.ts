/**
 * Business settings for the website and dashboard.
 *
 * To use this for real (or for another landlord), edit the values below.
 * Houses, tenants and rents are NOT here: they live in the database and are
 * edited in the owner dashboard (starting data comes from /seed).
 */
export const siteConfig = {
  /** Shown in the header, page titles and footer. */
  businessName: "5A Rentals",
  /** The "5A" plaque used as the logo. */
  logoText: "5A",
  /** Short line about who runs it (footer). */
  aboutLine: "Run by the Bañas family.",
  /** One line under the headline on the home page. */
  tagline: "Clean, well-kept houses for rent, managed directly by our family.",

  /** Home page hero. */
  hero: {
    title: "Six small houses in a quiet eskinita near Dasmariñas West NHS.",
  },

  /**
   * The row as it stands on the ground, left to right (house slugs). "parking" marks the
   * motorcycle parking between two houses. Houses not listed here show at the end.
   */
  row: ["acacia", "narra", "molave", "parking", "banaba", "kamagong", "yakal"],

  /**
   * Stand-in photos (Unsplash, free licence) until the family's real photos arrive.
   * A house with its own photo in the dashboard always uses that instead.
   */
  photos: {
    hero: "1783334538188-4f4aed783057",
    visit: "1795539320957-04b992e46c9d",
    room: "1633110187937-6e3b2f36dfca",
    roomThumbs: ["1606796913825-2b02883605e9", "1634672050277-16639332c727", "1713832139677-a03a41b602e3"],
    close: "1638531540340-9c3d9f3c3077",
    credit: "Patrick Petit, The Namkhan, Polina Kuzovkova, laura adai and others on Unsplash",
  },

  location: {
    /** Used in the home page headline: "Houses for rent in …" */
    city: "Dasmariñas City",
    province: "Cavite",
    /** The landmark the houses are near. */
    nearLandmark: "Dasmariñas West National High School",
    /** Short form for tight spots (location strip, hero line). */
    nearLandmarkShort: "Dasmariñas West NHS",
    /** Places one jeep ride away (the "One jeep ride away" signboards). */
    oneRideTo: [
      { name: "WalterMart", note: "Mall and groceries" },
      { name: "Public market", note: "Bayan, the town proper" },
      { name: "Emilio Aguinaldo College", note: "EAC" },
    ],
  },

  /** "Questions" on the home page. */
  faq: [
    { t: "Moving in", q: "How much do I pay to move in?", a: "One month advance and one month deposit." },
    { t: "Moving in", q: "Can I see the house first?", a: "Yes, and it is free. Pick a viewing day above and we confirm on Messenger." },
    { t: "Bills", q: "Are water and electricity included?", a: 'No. Each house shows "Own meter" (you pay only what you use) or "Shared".' },
    { t: "Bills", q: "How do I pay rent?", a: "GCash or cash." },
    { t: "House rules", q: "Is there parking?", a: "Yes, for motorcycles only, between House 3 and House 4, right by the gate." },
    { t: "House rules", q: "What are the house rules?", a: "Quiet hours are 10 PM to 6 AM. Rent is paid on or before the due date." },
  ],

  contact: {
    /** Mobile number for the Call / Text buttons. (Placeholder) */
    phone: "0900 000 0000",
    /** Optional public email. Leave empty to hide it. */
    email: "",
    /** Full Facebook page link. (Placeholder) */
    facebookPageUrl: "https://www.facebook.com/your-page",
    /** The page's username, used for the Messenger button: m.me/<username>. (Placeholder) */
    messengerUsername: "your-page",
    /** When the family usually replies, shown near the inquiry form. */
    replyTime: "We usually reply within the day.",
  },

  currency: { code: "PHP", locale: "en-PH" },
  timeZone: "Asia/Manila",

  reminders: {
    /** Unpaid rent shows as "due soon" this many days before its due date. */
    rentDueSoonDays: 5,
    /** A lease shows as "ending soon" this many days before it ends. */
    leaseEndingSoonDays: 60,
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function messengerUrl(): string {
  return `https://m.me/${siteConfig.contact.messengerUsername}`;
}

/** Unsplash image URL for a stand-in photo id at a given width. */
export function standInPhoto(id: string, width: number): string {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=70&auto=format&fit=crop`;
}
