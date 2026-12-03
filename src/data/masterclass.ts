/**
 * Masterclass content model.
 *
 * Mirrors the CMS fields listed in the PRD. Today the page reads from this
 * file; later this becomes the CMS/API response for the active masterclass.
 * All times are ISO strings with the IST offset (+05:30).
 */

export type SessionFormat = "Online" | "Offline";

/**
 * A company logo. `crop` trims built-in whitespace: fractions of the image
 * (0–1) for the visible box, plus the file's own width/height ratio.
 */
export type CompanyLogo = {
  name: string;
  src: string;
  crop?: { left: number; top: number; width: number; height: number; aspect: number };
};

export type Speaker = {
  name: string;
  designation: string;
  organisation?: string;
  photo: string;
  /** Company logos. Use SVGs (or PNGs at least 3x the display size) so they stay sharp. */
  companyLogos?: CompanyLogo[];
  /** One-line credentials shown under the name in Fold 2, e.g. "SWE @Microsoft | Ex Flipkart & Visa". */
  headline?: string;
  /** Full LinkedIn profile URL. The LinkedIn button only shows when this is set. */
  linkedin?: string;
  /** Short biography for the speaker profile card (Fold 2). One string per paragraph. */
  bio?: string[];
};

export type AgendaItem = {
  title: string;
  description?: string;
  /** Optional ISO start/end times (IST) for this block. */
  startAt?: string;
  endAt?: string;
};

/**
 * Fold 2 ("About this masterclass"). Every field marked optional disappears
 * from the page when left empty.
 */
export type MasterclassDetails = {
  /** Category tag shown above the title, e.g. "System Design". */
  category?: string;
  /** Overview, one string per paragraph. */
  overview: string[];
  /** Learning outcomes; at least one. */
  learningOutcomes: [string, ...string[]];
  /** What students will build or experience during the session. */
  buildExperience?: string;
  topics: string[];
  /** Catalyst tracks/semesters this masterclass connects to. */
  connectsTo?: string[];
  audience: string[];
  prerequisites?: string;
  agenda?: AgendaItem[];
};

export type Masterclass = {
  slug: string;
  title: string;
  /** How the title breaks across the two big hero lines. Falls back to `title` on one line. */
  titleLines?: [string, string];
  /** Optional emoji shown before the first title line. */
  titleEmoji?: string;
  shortDescription: string;
  /** 2–4 short takeaways shown as chips under the description. Optional. */
  highlights?: string[];
  banner: { desktop: string; mobile?: string; alt: string };
  startAt: string;
  endAt: string;
  /** Registrations close (and the page switches to the next masterclass) at this time. */
  registrationCloseAt: string;
  format: SessionFormat;
  speaker: Speaker;
  details: MasterclassDetails;
  seo: { title: string; description: string; shareImage: string };
};

const ASSETS = "https://engagement-session-for-catalyst.vercel.app/images";

export const activeMasterclass: Masterclass = {
  slug: "how-whatsapp-was-built",
  title: "How WhatsApp Was Built",
  titleLines: ["How WhatsApp", "Was Built"],
  shortDescription:
    "Over 2 billion people use WhatsApp, built by a famously small engineering team. Learn the architecture, trade-offs and scaling decisions behind it.",
  highlights: ["Real-time messaging architecture", "Scaling to billions of users", "Engineering trade-offs"],
  banner: {
    desktop: `${ASSETS}/sessions/how-whatsapp-was-built.jpg`,
    alt: "How WhatsApp Was Built masterclass banner",
  },
  startAt: "2026-12-05T16:00:00+05:30",
  endAt: "2026-12-05T18:00:00+05:30",
  registrationCloseAt: "2026-12-05T14:00:00+05:30",
  format: "Online",
  speaker: {
    name: "Shruti Grover",
    designation: "Software Engineer",
    organisation: "Microsoft",
    photo: `${ASSETS}/mentors/shruti-grover.jpg`,
    headline: "SWE @Microsoft | Ex Flipkart & Visa",
    // TODO: replace with the instructor's real profile URL, e.g. https://www.linkedin.com/in/<handle>
    linkedin: "https://www.linkedin.com/",
    companyLogos: [
      // High-resolution logos (Wikimedia Commons) so they stay sharp on retina screens.
      { name: "Microsoft", src: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
      {
        name: "Flipkart",
        src: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Flipkart_logo_%282026%29.svg",
        // This file has wide margins; show only the wordmark + bag.
        crop: { left: 0.105, top: 0.335, width: 0.79, height: 0.33, aspect: 1200 / 800 },
      },
      { name: "Visa", src: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Visa_Inc._logo_%282021%E2%80%93present%29.svg" },
    ],
  },
  // Sample content for the "How WhatsApp Was Built" masterclass (kept short on purpose).
  details: {
    category: "System Design",
    overview: [
      "A famously small team built an app that billions rely on every day. Break down the engineering decisions that make it fast, reliable and private.",
    ],
    learningOutcomes: [
      "How a message travels from your phone to a friend's in milliseconds",
      "What servers, databases and load balancers do",
      "How end-to-end encryption keeps chats private",
      "Core system design ideas: scale, reliability and trade-offs",
    ],
    connectsTo: ["System Design", "Computer Networks"],
    topics: ["System design", "Real-time messaging", "Encryption", "Scalability"],
    audience: ["1st & 2nd year students", "Aspiring software engineers"],
    prerequisites: "None",
    agenda: [
      { title: "Why WhatsApp is an engineering marvel", startAt: "2026-12-05T16:00:00+05:30" },
      { title: "Anatomy of a message", startAt: "2026-12-05T16:15:00+05:30" },
      { title: "Scaling to billions", startAt: "2026-12-05T16:50:00+05:30" },
      { title: "Live Q&A", startAt: "2026-12-05T17:40:00+05:30" },
    ],
  },
  seo: {
    title: "How WhatsApp Was Built · Free Masterclass | uGSOT Catalyst",
    description:
      "Free live masterclass with Shruti Grover (SWE @ Microsoft). Register on uGSOT Catalyst to attend.",
    shareImage: `${ASSETS}/sessions/how-whatsapp-was-built.jpg`,
  },
};
