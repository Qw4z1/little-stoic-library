import { marked } from "marked";
import { FEATURED_GUIDES, getHub } from "./site";

export type PostMeta = {
  title: string;
  slug: string;
  date: string;
  updated: string;
  author: string;
  description: string;
  hub: string;
  featuredImage: string;
  /** false = never show in featured / related spots */
  feature: boolean;
  prompt: string;
};
export type Post = PostMeta & { body: string };

const files = import.meta.glob("../content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export function parseFrontmatter(raw: string): Post {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error("Post is missing frontmatter");
  const data = new Map<string, string>();
  for (const line of m[1]!.split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1).replace(/\\"/g, '"');
    data.set(key, val);
  }
  return {
    title: data.get("title") ?? "",
    slug: data.get("slug") ?? "",
    date: data.get("date") ?? "",
    updated: data.get("updated") || data.get("date") || "",
    author: data.get("author") || "Daily Stoic Wisdom",
    description: data.get("description") ?? "",
    hub: data.get("hub") ?? "",
    featuredImage: data.get("featuredImage") ?? "",
    feature: data.get("feature") !== "false",
    prompt: data.get("prompt") ?? "",
    body: (m[2] ?? "").replace(/<!--[\s\S]*?-->/g, "").trim(),
  };
}

export function sortNewest<T extends PostMeta>(list: T[]) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export const allPosts: Post[] = sortNewest(Object.values(files).map(parseFrontmatter));

export const PAGE_SIZE = 12;

export function toMeta({ body: _b, ...meta }: Post): PostMeta {
  return meta;
}

export function listPosts(opts: { hub?: string | undefined; page?: number | undefined }, source: Post[] = allPosts) {
  const filtered = opts.hub ? source.filter((p) => p.hub === opts.hub) : source;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, opts.page ?? 1), totalPages);
  return {
    items: filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(toMeta),
    page,
    totalPages,
    total: filtered.length,
  };
}

export function getPost(slug: string) {
  return allPosts.find((p) => p.slug === slug);
}

export function getRelated(post: PostMeta, n = 3, source: Post[] = allPosts) {
  return source
    .filter((p) => p.hub === post.hub && p.slug !== post.slug && p.feature)
    .slice(0, n)
    .map(toMeta);
}

export function getFeatured(slugs = FEATURED_GUIDES, source: Post[] = allPosts) {
  return slugs
    .map((s) => source.find((p) => p.slug === s))
    .filter((p): p is Post => !!p && p.feature)
    .map(toMeta);
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function renderPost(body: string) {
  let html = marked.parse(body, { async: false }) as string;
  const toc: { id: string; text: string; level: number }[] = [];
  html = html.replace(/<h([23])>(.*?)<\/h\1>/g, (_m, lvl, inner) => {
    const id = slugify(inner);
    toc.push({ id, text: inner.replace(/<[^>]+>/g, ""), level: Number(lvl) });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  html = html.replace(/<img /g, '<img loading="lazy" decoding="async" ');
  // Split after the first section so the app card can sit between sections.
  const h2s = [...html.matchAll(/<h2 /g)];
  const splitAt = h2s.length >= 2 ? h2s[1]!.index! : -1;
  return {
    intro: splitAt > 0 ? html.slice(0, splitAt) : html,
    rest: splitAt > 0 ? html.slice(splitAt) : "",
    toc: toc.filter((t) => t.level === 2),
  };
}

export function promptFor(post: PostMeta) {
  return post.prompt || getHub(post.hub)?.prompt || "What is within your control today?";
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
