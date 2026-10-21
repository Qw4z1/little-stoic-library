import { createFileRoute, notFound } from "@tanstack/react-router";
import { HubPage } from "@/components/HubPage";
import { SITE_NAME, getHub, hubPath } from "@/lib/site";
import { breadcrumbLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/philosophers/$slug")({
  loader: ({ params }) => {
    const hub = getHub(params.slug, "philosopher");
    if (!hub) throw notFound();
    return { hub };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: `Not found — ${SITE_NAME}` }, { name: "robots", content: "noindex" }] };
    const { hub } = loaderData;
    const path = hubPath(hub);
    return seo({
      title: `${hub.name}: Life, Ideas and Quotes | ${SITE_NAME}`,
      description: `Articles about ${hub.name}: who they were, what they taught, and how to use their ideas today.`,
      path,
      jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: hub.name, path }])],
    });
  },
  component: () => <HubPage hub={Route.useLoaderData().hub} />,
});
