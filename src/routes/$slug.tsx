import { createFileRoute, notFound } from "@tanstack/react-router";
import icon from "@/assets/app-icon.webp";
import { AppDownloadCard } from "@/components/StoreBadges";
import { Breadcrumbs } from "@/components/SiteChrome";
import { PostGrid } from "@/components/PostCard";
import { formatDate, getPost, getRelated, promptFor, renderPost, toMeta } from "@/lib/posts";
import { AUTHOR, SITE_NAME, absUrl, getHub, hubPath } from "@/lib/site";
import { breadcrumbLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    const hub = getHub(post.hub);
    return {
      post: toMeta(post),
      html: renderPost(post.body),
      related: getRelated(post),
      hub: hub ? { name: hub.name, path: hubPath(hub) } : null,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: `Not found — ${SITE_NAME}` }, { name: "robots", content: "noindex" }] };
    const { post, hub } = loaderData;
    const path = `/${post.slug}/`;
    const crumbs = [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog/" },
      ...(hub ? [hub] : []),
      { name: post.title, path },
    ];
    return seo({
      title: `${post.title} | ${SITE_NAME}`,
      description: post.description,
      path,
      type: "article",
      image: post.featuredImage || undefined,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated,
          author: { "@type": "Person", name: post.author },
          publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absUrl("/favicon.png") } },
          mainEntityOfPage: absUrl(path),
          ...(post.featuredImage ? { image: absUrl(post.featuredImage) } : {}),
        },
        breadcrumbLd(crumbs),
      ],
    });
  },
  component: PostPage,
});

function PostPage() {
  const { post, html, related, hub } = Route.useLoaderData();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    ...(hub ? [hub] : []),
    { name: post.title, path: `/${post.slug}/` },
  ];
  return (
    <article className="container-page max-w-3xl py-10 md:py-16">
      <Breadcrumbs items={crumbs} />
      <header className="mt-8 space-y-5">
        {hub && <a href={hub.path} className="eyebrow hover:underline">{hub.name}</a>}
        <h1 className="text-4xl md:text-5xl">{post.title}</h1>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <img src={icon} alt={`${post.author} avatar`} width={44} height={44} className="h-11 w-11 rounded-full" />
          <div>
            <p className="font-medium text-foreground">{post.author}</p>
            <p>
              Published <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated !== post.date && (
                <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>
              )}
            </p>
          </div>
        </div>
      </header>

      {post.featuredImage && (
        <img src={post.featuredImage} alt={post.title} className="mt-8 w-full rounded-2xl" />
      )}

      {html.toc.length >= 3 && (
        <nav aria-label="Table of contents" className="mt-10 rounded-2xl bg-muted p-6">
          <p className="eyebrow mb-3">In this post</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            {html.toc.map((t) => (
              <li key={t.id}><a href={`#${t.id}`} className="link-accent">{t.text}</a></li>
            ))}
          </ol>
        </nav>
      )}

      <div className="prose-stoic mt-10">
        <div dangerouslySetInnerHTML={{ __html: html.intro }} />
        {html.rest && <AppDownloadCard placement="post_mid" />}
        {html.rest && <div dangerouslySetInnerHTML={{ __html: html.rest }} />}
      </div>

      <aside className="mt-12 rounded-2xl border-l-4 border-terracotta bg-secondary p-6 md:p-8">
        <p className="eyebrow">Try this today</p>
        <p className="mt-3 font-serif text-2xl leading-snug">{promptFor(post)}</p>
        <p className="mt-3 text-sm text-muted-foreground">Write one honest sentence. That's enough.</p>
      </aside>

      <AppDownloadCard placement="post_end" title="Keep the practice going" />

      <section aria-labelledby="author-heading" className="mt-12 flex gap-4 border-t border-border pt-8">
        <img src={icon} alt={`${AUTHOR.name} avatar`} width={64} height={64} loading="lazy" className="h-16 w-16 rounded-full" />
        <div>
          <h2 id="author-heading" className="text-xl">About {post.author}</h2>
          <p className="mt-1 text-muted-foreground">{AUTHOR.bio}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-6 text-3xl">Related reading</h2>
          <PostGrid posts={related} />
        </section>
      )}
    </article>
  );
}
