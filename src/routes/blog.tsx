import { Link, createFileRoute } from "@tanstack/react-router";
import { PostGrid } from "@/components/PostCard";
import { Breadcrumbs } from "@/components/SiteChrome";
import { listPosts } from "@/lib/posts";
import { HUBS, SITE_NAME, getHub } from "@/lib/site";
import { breadcrumbLd, seo } from "@/lib/seo";

type Search = { page?: number | undefined; hub?: string | undefined };

export const Route = createFileRoute("/blog")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    page: Number(s["page"]) > 1 ? Math.floor(Number(s["page"])) : undefined,
    hub: typeof s["hub"] === "string" && getHub(s["hub"]) ? s["hub"] : undefined,
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => listPosts({ hub: deps.hub, page: deps.page }),
  head: ({ loaderData }) => {
    const page = loaderData?.page ?? 1;
    const suffix = page > 1 ? ` — Page ${page}` : "";
    return seo({
      title: `Stoicism Blog: Guides and Ideas${suffix} | ${SITE_NAME}`,
      description:
        "Practical Stoicism for modern life. Guides on resilience, simplicity, work and relationships, plus profiles of Marcus Aurelius, Seneca and Epictetus.",
      path: page > 1 ? `/blog/?page=${page}` : "/blog/",
      jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }])],
    });
  },
  component: BlogIndex,
});

function BlogIndex() {
  const { items, page, totalPages } = Route.useLoaderData();
  const { hub } = Route.useSearch();
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm transition-colors ${active ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground"}`;
  return (
    <div className="container-page py-10 md:py-16">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }]} />
      <header className="mt-8 max-w-2xl space-y-4">
        <h1 className="text-4xl md:text-6xl">The Stoic blog</h1>
        <p className="text-lg text-muted-foreground">Short, practical reads on living calmly with ancient ideas.</p>
      </header>
      <nav aria-label="Filter by topic" className="mt-10 flex flex-wrap gap-2">
        <Link to="/blog/" search={{}} className={chip(!hub)}>All</Link>
        {HUBS.map((h) => (
          <Link key={h.slug} to="/blog/" search={{ hub: h.slug }} className={chip(hub === h.slug)}>{h.name}</Link>
        ))}
      </nav>
      <div className="mt-10"><PostGrid posts={items} /></div>
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-4">
          {page > 1 && <Link to="/blog/" search={{ hub, page: page - 1 }} className="btn-outline">Newer</Link>}
          <span className="text-sm text-muted-foreground">Page {page} of {totalPages}</span>
          {page < totalPages && <Link to="/blog/" search={{ hub, page: page + 1 }} className="btn-outline">Older</Link>}
        </nav>
      )}
    </div>
  );
}
