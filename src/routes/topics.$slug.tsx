import { createFileRoute, notFound } from "@tanstack/react-router";
import { HubPage } from "@/components/HubPage";
import { SITE_NAME, getHub, hubPath } from "@/lib/site";
import { breadcrumbLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/topics/$slug")({
  loader: ({ params }) => {
    const hub = getHub(params.slug, "topic");
    if (!hub) throw notFound();
    return { hub };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: `Not found — ${SITE_NAME}` }, { name: "robots", content: "noindex" }] };
    const { hub } = loaderData;
    const path = hubPath(hub);
    return seo({
      title: `Stoicism and ${hub.name}: Guides | ${SITE_NAME}`,
      description: `Stoic articles on ${hub.name.toLowerCase()}: practical ideas from Marcus Aurelius, Seneca and Epictetus for everyday life.`,
      path,
      jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: hub.name, path }])],
    });
  },
  component: () => <HubPage hub={Route.useLoaderData().hub} />,
});
