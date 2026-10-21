import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import icon from "@/assets/app-icon.webp";
import { SUPPORT_EMAIL, SITE_NAME, COMPANY } from "@/lib/site";
import { StoreBadge, StoreBadges, usePlatform } from "./StoreBadges";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
          <img src={icon} alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
          <span className="font-serif text-lg md:text-xl">{SITE_NAME}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-sm font-medium">
          <Link to="/blog/" className="hidden hover:text-terracotta-ink sm:inline">Blog</Link>
          <Link to="/guided-journal/" className="hidden hover:text-terracotta-ink sm:inline">Guided Journal</Link>
          <Link to="/about/" className="hidden hover:text-terracotta-ink md:inline">About</Link>
          <Link to="/" hash="download" className="btn-primary !px-4 !py-2 text-sm">Get the app</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="font-serif text-2xl">{SITE_NAME}</p>
          <p className="max-w-xs text-sm opacity-80">Calm in a chaotic world. One Stoic idea a day.</p>
          <StoreBadges placement="footer" />
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:col-span-2 md:grid-cols-3">
          <Link to="/blog/" className="hover:underline">Blog</Link>
          <Link to="/guided-journal/" className="hover:underline">Guided Journal</Link>
          <Link to="/about/" className="hover:underline">About</Link>
          <Link to="/contact/" className="hover:underline">Contact</Link>
          <Link to="/privacy-policy/" className="hover:underline">Privacy Policy</Link>
          <Link to="/terms/" className="hover:underline">Terms</Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="col-span-2 hover:underline md:col-span-3">{SUPPORT_EMAIL}</a>
        </nav>
      </div>
      <div className="border-t border-ink-foreground/15">
        <p className="container-page py-6 text-xs opacity-70">
          © {COMPANY}, Stockholm. Built by a small indie team in Stockholm.
        </p>
      </div>
    </footer>
  );
}

/** Mobile-only sticky bar that appears once the element with `targetId` leaves the viewport. */
export function StickyAppBar({ targetId }: { targetId: string }) {
  const [show, setShow] = useState(false);
  const platform = usePlatform();
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e?.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);
  if (!show) return null;
  return (
    <div className="animate-slide-up fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <img src={icon} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
          <p className="text-sm font-semibold leading-tight">Get the app<br /><span className="font-normal text-muted-foreground">Free to start</span></p>
        </div>
        {platform === "desktop" ? (
          <StoreBadges placement="sticky_bar" className="!gap-2 [&_img]:!h-9" />
        ) : (
          <StoreBadge store={platform} placement="sticky_bar" />
        )}
      </div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-foreground">{it.name}</span>
            ) : (
              <a href={it.path} className="hover:text-foreground hover:underline">{it.name}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
