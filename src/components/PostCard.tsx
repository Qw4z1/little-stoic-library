import { Link } from "@tanstack/react-router";
import { formatDate, type PostMeta } from "@/lib/posts";
import { getHub } from "@/lib/site";

export function PostCard({ post }: { post: PostMeta }) {
  const hub = getHub(post.hub);
  return (
    <article className="card-soft group flex h-full flex-col overflow-hidden">
      {post.featuredImage && (
        <img
          src={post.featuredImage}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {hub && <p className="eyebrow">{hub.name}</p>}
        <h3 className="text-xl leading-snug">
          <Link to="/$slug" params={{ slug: post.slug }} className="after:absolute-none group-hover:text-terracotta-ink">
            {post.title}
          </Link>
        </h3>
        <p className="mt-auto text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </div>
    </article>
  );
}

export function PostGrid({ posts }: { posts: PostMeta[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
