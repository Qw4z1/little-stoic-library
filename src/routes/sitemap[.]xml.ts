import { createFileRoute } from "@tanstack/react-router";
import { allPosts } from "@/lib/posts";
import { HUBS, absUrl, hubPath } from "@/lib/site";

export function buildSitemap() {
  const entries: { loc: string; lastmod?: string }[] = [
    { loc: "/" },
    { loc: "/blog/" },
    { loc: "/guided-journal/" },
    { loc: "/about/" },
    { loc: "/contact/" },
    { loc: "/privacy-policy/" },
    { loc: "/terms/" },
    ...HUBS.map((h) => ({ loc: hubPath(h) })),
    ...allPosts.map((p) => ({ loc: `/${p.slug}/`, lastmod: p.updated })),
  ];
  const body = entries
    .map((e) => `  <url><loc>${absUrl(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}</url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        }),
    },
  },
});
