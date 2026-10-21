import { useEffect, useState } from "react";
import appStoreBadge from "@/assets/appstore-badge.png";
import playBadge from "@/assets/playstore-badge.png";
import { APP_STORE_URL, PLAY_STORE_URL, STATS } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export type Platform = "ios" | "android" | "desktop";

export function detectPlatform(ua: string, maxTouchPoints = 0): Platform {
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/macintosh/i.test(ua) && maxTouchPoints > 1) return "ios"; // iPadOS
  return "desktop";
}

export function usePlatform() {
  const [p, setP] = useState<Platform>("desktop");
  useEffect(() => {
    setP(detectPlatform(navigator.userAgent, navigator.maxTouchPoints));
  }, []);
  return p;
}

type BadgeProps = { store: "ios" | "android"; placement: string; large?: boolean };

export function StoreBadge({ store, placement, large }: BadgeProps) {
  const ios = store === "ios";
  return (
    <a
      href={ios ? APP_STORE_URL : PLAY_STORE_URL}
      target="_blank"
      rel="noopener"
      onClick={() =>
        trackEvent("store_badge_click", {
          store: ios ? "app_store" : "google_play",
          page: window.location.pathname,
          placement,
        })
      }
      className="inline-block transition-transform hover:-translate-y-0.5"
    >
      <img
        src={ios ? appStoreBadge : playBadge}
        alt={ios ? "Download Daily Stoic Wisdom on the App Store" : "Get Daily Stoic Wisdom on Google Play"}
        width={ios ? 540 : 1080}
        height={ios ? 156 : 312}
        loading="lazy"
        decoding="async"
        className={large ? "h-14 w-auto md:h-[3.75rem]" : "h-11 w-auto md:h-12"}
      />
    </a>
  );
}

export function StoreBadges({ placement, className = "" }: { placement: string; className?: string }) {
  const platform = usePlatform();
  const order: ("ios" | "android")[] = platform === "android" ? ["android", "ios"] : ["ios", "android"];
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {order.map((s, i) => (
        <StoreBadge key={s} store={s} placement={placement} large={platform === "desktop" || i === 0} />
      ))}
    </div>
  );
}

export function RatingLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      <span aria-hidden="true">★</span> {STATS.iosRating} on the App Store ·{" "}
      <span aria-hidden="true">★</span> {STATS.androidRating} on Google Play · {STATS.downloads} downloads
    </p>
  );
}

export function AppDownloadCard({ placement, title = "Get one Stoic idea a day" }: { placement: string; title?: string }) {
  return (
    <aside className="card-soft my-10 flex flex-col gap-4 p-6 md:p-8" aria-label="Download the app">
      <p className="eyebrow">The app</p>
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <p className="text-muted-foreground">
        Daily quotes on your home screen and one reflection prompt to make them stick. Free to start.
      </p>
      <StoreBadges placement={placement} />
      <RatingLine />
    </aside>
  );
}
