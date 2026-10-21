<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Blog posts live as markdown in `src/content/posts/*.md`, loaded eagerly via `import.meta.glob` so content is in the SSR HTML; never fetch posts client-side.
- Posts sit at root `/<slug>/` (route `src/routes/$slug.tsx`) and the router uses `trailingSlash: "always"` to preserve the legacy WordPress URLs; Link `to` literals must end in `/`.
- All head tags go through `seo()` in `src/lib/seo.ts` so every page gets title, description, canonical, OG and Twitter tags.
- Site-wide facts (store links, ratings, hubs, newsletter endpoint, journal link) live in `src/lib/site.ts`; edit there, not in components.
- Store badge clicks go through `trackEvent` in `src/lib/analytics.ts` (dataLayer/gtag/Plausible agnostic).
