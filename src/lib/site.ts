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
  androidRating: "4.8",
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


export type HubKind = "topic" | "philosopher";
export type Hub = { slug: string; name: string; kind: HubKind; intro: string; prompt: string };

export const HUBS: Hub[] = [
  { slug: "getting-started", name: "Getting Started", kind: "topic", intro: "New to Stoicism? These posts cover the basic ideas and a few simple practices you can try this week, without reading a whole library first.", prompt: "What is one thing today that is fully within your control?" },
  { slug: "resilience", name: "Resilience", kind: "topic", intro: "Stoic tools for hard weeks, from sorting out what's yours to act on to getting through a setback without pretending it's fine.", prompt: "What would this setback look like if you treated it as training?" },
  { slug: "memento-mori", name: "Memento Mori", kind: "topic", intro: "Memento mori means \"remember you will die.\" These posts look at why the Stoics kept that thought close, and how it can change what you do with an ordinary day.", prompt: "If today were your last ordinary day, what would you stop postponing?" },
  { slug: "simplicity", name: "Simplicity", kind: "topic", intro: "Wanting less leaves more room for what you care about. Here's what the Stoics and Cynics said about owning less, and how to try it without moving into a barrel.", prompt: "What is one thing you could do without this week?" },
  { slug: "money-and-work", name: "Money & Work", kind: "topic", intro: "Stoic ideas applied to work, business and money, including the old question of how much is enough.", prompt: "Which part of your work today depends only on your own effort?" },
  { slug: "relationships", name: "Relationships", kind: "topic", intro: "The Stoics wrote a lot about other people: friends, family, rivals and the ones who drive us up the wall. These posts put that to use in everyday relationships.", prompt: "Whose behaviour are you trying to control, and what can you control instead?" },
  { slug: "marcus-aurelius", name: "Marcus Aurelius", kind: "philosopher", intro: "Marcus Aurelius ruled Rome from 161 to 180 AD and kept a private notebook we now call the Meditations. Here's his life, his writing and how to read him today.", prompt: "What would you write in your own notebook tonight, as Marcus did?" },
  { slug: "seneca", name: "Seneca", kind: "philosopher", intro: "Seneca was a Roman statesman, playwright and adviser to Nero, and his letters are still some of the most readable Stoic writing. Start here for his life and his ideas on time, fear and friendship.", prompt: "Where did you lose time today, and was it worth it?" },
  { slug: "epictetus", name: "Epictetus", kind: "philosopher", intro: "Epictetus was born into slavery and became one of the most influential Stoic teachers. His student Arrian wrote down the lessons we still read, including the short Handbook.", prompt: "What upset you today: the event, or your judgement of it?" },
  { slug: "zeno", name: "Zeno of Citium", kind: "philosopher", intro: "Zeno of Citium founded Stoicism in Athens around 300 BC, teaching at the Painted Porch, the Stoa Poikile, that gave the school its name.", prompt: "What loss in your life later led somewhere good?" },
  { slug: "cynics", name: "The Cynics", kind: "philosopher", intro: "Before the Stoics came the Cynics. Diogenes and Crates lived with almost nothing and mocked convention, and Zeno studied with Crates before founding his own school.", prompt: "Which habit do you keep only because others expect it?" },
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
};

export function absUrl(path: string) {
  return SITE_URL + path;
}
