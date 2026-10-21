import { describe, expect, it } from "vitest";
import { PAGE_SIZE, allPosts, getFeatured, getRelated, listPosts } from "@/lib/posts";
import { detectPlatform } from "@/components/StoreBadges";
import { buildSitemap } from "@/routes/sitemap[.]xml";

const ELECTION = "finding-peace-when-your-candidate-loses-a-stoic-guide-to-2024-election-season";

describe("blog rules", () => {
  it("has all 32 existing posts", () => {
    expect(allPosts).toHaveLength(32);
  });
  it("lists 12 per page, newest first", () => {
    const { items, totalPages } = listPosts({ page: 1 });
    expect(PAGE_SIZE).toBe(12);
    expect(items).toHaveLength(12);
    expect(totalPages).toBe(3);
    expect(items[0]?.slug).toBe("when-everything-falls-apart-how-stoicism-becomes-your-anchor");
  });
  it("never features the election post", () => {
    expect(getFeatured().map((p) => p.slug)).not.toContain(ELECTION);
    const resilience = allPosts.filter((p) => p.hub === "resilience");
    for (const p of resilience) expect(getRelated(p).map((r) => r.slug)).not.toContain(ELECTION);
  });
  it("related posts come from the same hub", () => {
    const p = allPosts.find((x) => x.hub === "getting-started")!;
    const rel = getRelated(p);
    expect(rel).toHaveLength(3);
    expect(rel.every((r) => r.hub === "getting-started")).toBe(true);
  });
  it("sitemap keeps root-level post URLs with trailing slash", () => {
    const xml = buildSitemap();
    expect(xml).toContain("<loc>https://dailystoicwisdom.app/the-stoic-path-to-wealth/</loc>");
    expect(xml).not.toContain("/blog/the-stoic-path-to-wealth");
  });
});

describe("device detection", () => {
  it("detects iOS, Android and desktop", () => {
    expect(detectPlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)")).toBe("ios");
    expect(detectPlatform("Mozilla/5.0 (Linux; Android 14)")).toBe("android");
    expect(detectPlatform("Mozilla/5.0 (Windows NT 10.0)")).toBe("desktop");
  });
});
