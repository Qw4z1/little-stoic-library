export const SITE_URL = "https://dailystoicwisdom.app";
export const SITE_NAME = "Daily Stoic Wisdom";
export const COMPANY = "Sabumbi AB";
export const SUPPORT_EMAIL = "support@sabumbi.se";

export const APP_STORE_URL = "https://apps.apple.com/us/app/daily-stoic-wisdom-quotes/id6502435057";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=se.sabumbi.dailystoic.wisdom";

/** Only real, user-supplied numbers. Never invent new ones. */
export const STATS = {
  iosRating: "4.7",
  androidRating: "4.5",
  downloads: "10,000+",
  downloadsShort: "10K+",
  newsletterReaders: "900+",
};

/**
 * Newsletter: set `action` to your email provider's form endpoint
 * (Mailchimp, ConvertKit, MailerLite, Buttondown...). Empty = not connected yet.
 */
export const NEWSLETTER = {
  action: "",
  method: "post" as "post" | "get",
  emailFieldName: "email",
};

/** Guided Journal: replace with your real price and checkout link. */
export const JOURNAL = {
  priceLabel: "[Price placeholder]",
  buyUrl: "",
};

export type HubKind = "topic" | "philosopher";
export type Hub = { slug: string; name: string; kind: HubKind; intro: string; prompt: string };

export const HUBS: Hub[] = [
  { slug: "getting-started", name: "Getting Started", kind: "topic", intro: "[Placeholder intro] New to Stoicism? Start with these guides.", prompt: "What is one thing today that is fully within your control?" },
  { slug: "resilience", name: "Resilience", kind: "topic", intro: "[Placeholder intro] Stoic tools for hard days.", prompt: "What would this setback look like if you treated it as training?" },
  { slug: "memento-mori", name: "Memento Mori", kind: "topic", intro: "[Placeholder intro] Remembering death to live fully.", prompt: "If today were your last ordinary day, what would you stop postponing?" },
  { slug: "simplicity", name: "Simplicity", kind: "topic", intro: "[Placeholder intro] Wanting less and living more.", prompt: "What is one thing you could do without this week?" },
  { slug: "money-and-work", name: "Money & Work", kind: "topic", intro: "[Placeholder intro] Stoic thinking for wealth, work and business.", prompt: "Which part of your work today depends only on your own effort?" },
  { slug: "relationships", name: "Relationships", kind: "topic", intro: "[Placeholder intro] Stoicism with other people.", prompt: "Whose behaviour are you trying to control, and what can you control instead?" },
  { slug: "marcus-aurelius", name: "Marcus Aurelius", kind: "philosopher", intro: "[Placeholder intro] The emperor who wrote Meditations.", prompt: "What would you write in your own notebook tonight, as Marcus did?" },
  { slug: "seneca", name: "Seneca", kind: "philosopher", intro: "[Placeholder intro] Statesman, writer and author of the Letters.", prompt: "Where did you lose time today, and was it worth it?" },
  { slug: "epictetus", name: "Epictetus", kind: "philosopher", intro: "[Placeholder intro] From slavery to Stoic teacher.", prompt: "What upset you today: the event, or your judgement of it?" },
  { slug: "zeno", name: "Zeno of Citium", kind: "philosopher", intro: "[Placeholder intro] The founder of Stoicism.", prompt: "What loss in your life later led somewhere good?" },
  { slug: "cynics", name: "The Cynics", kind: "philosopher", intro: "[Placeholder intro] Diogenes, Crates and the radical roots of Stoicism.", prompt: "Which habit do you keep only because others expect it?" },
];

export function getHub(slug: string, kind?: HubKind) {
  return HUBS.find((h) => h.slug === slug && (!kind || h.kind === kind));
}

export function hubPath(hub: Hub) {
  return `/${hub.kind === "topic" ? "topics" : "philosophers"}/${hub.slug}/`;
}

export const FEATURED_GUIDES = [
  "how-to-start-your-stoic-journey-ancient-wisdom-for-modern-life",
  "5-stoic-hacks-for-crushing-anxiety-ancient-wisdom-for-modern-stress",
  "memento-mori-the-surprising-stoic-secret-to-living-fully",
];

export const AUTHOR = {
  name: "Daily Stoic Wisdom",
  bio: "[Placeholder bio] Short author bio goes here: who writes these posts and why.",
};

export function absUrl(path: string) {
  return SITE_URL + path;
}
