import { SITE_NAME, absUrl } from "./site";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Absolute or root-relative image path (will be made absolute). */
  image?: string | undefined;
  jsonLd?: object[];
};

export function seo({ title, description, path, type = "website", image, jsonLd = [] }: SeoInput) {
  const url = absUrl(path);
  const img = image ? (image.startsWith("http") ? image : absUrl(image)) : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(img
        ? [
            { property: "og:image", content: img },
            { name: "twitter:image", content: img },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}
