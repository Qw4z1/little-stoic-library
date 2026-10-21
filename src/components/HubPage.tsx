import { listPosts } from "@/lib/posts";
import { hubPath, type Hub } from "@/lib/site";
import { Breadcrumbs } from "./SiteChrome";
import { PostGrid } from "./PostCard";
import { AppDownloadCard } from "./StoreBadges";

export function HubPage({ hub }: { hub: Hub }) {
  const { items } = listPosts({ hub: hub.slug, page: 1 });
  return (
    <div className="container-page py-10 md:py-16">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: hub.name, path: hubPath(hub) }]} />
      <header className="mt-8 max-w-2xl space-y-4">
        <p className="eyebrow">{hub.kind === "topic" ? "Topic" : "Philosopher"}</p>
        <h1 className="text-4xl md:text-6xl">{hub.name}</h1>
        <p className="text-lg text-muted-foreground">{hub.intro}</p>
      </header>
      <div className="mt-12"><PostGrid posts={items} /></div>
      <div className="mx-auto max-w-2xl"><AppDownloadCard placement={`hub_${hub.slug}`} /></div>
    </div>
  );
}
