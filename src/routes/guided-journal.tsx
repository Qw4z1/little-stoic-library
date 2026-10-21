import { createFileRoute } from "@tanstack/react-router";
import cover from "@/assets/journal-cover.webp";
import journalImage from "@/assets/journal-image.webp";
import { Breadcrumbs } from "@/components/SiteChrome";
import { AppDownloadCard } from "@/components/StoreBadges";
import { JOURNAL, SITE_NAME } from "@/lib/site";
import { breadcrumbLd, seo } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";

const THEMES = [
  "Virtue & Character",
  "Control & Acceptance",
  "Emotions & Mindset",
  "Purpose & Meaning",
  "Resilience & Adversity",
  "Gratitude & Contentment",
  "Relationships & Social Life",
  "Mortality & Perspective",
  "Daily Habits & Actions",
  "Wisdom & Learning",
];

export const Route = createFileRoute("/guided-journal")({
  head: () =>
    seo({
      title: `Stoic Guided Journal: 100 Questions for Clarity | ${SITE_NAME}`,
      description:
        "A guided Stoic journal with 100 questions across 10 themes, from virtue and control to mortality and gratitude. Write your way to a clearer mind.",
      path: "/guided-journal/",
      image: cover,
      jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guided Journal", path: "/guided-journal/" }])],
    }),
  component: Journal,
});

function BuyButton() {
  return JOURNAL.buyUrl ? (
    <a href={JOURNAL.buyUrl} className="btn-primary" onClick={() => trackEvent("journal_buy_click", { page: window.location.pathname })}>
      Buy the journal
    </a>
  ) : (
    <span className="btn-primary cursor-not-allowed opacity-60" aria-disabled="true">Buy the journal (link coming soon)</span>
  );
}

function Journal() {
  return (
    <>
      <section className="hero-bg">
        <div className="container-page py-10 md:py-16">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guided Journal", path: "/guided-journal/" }]} />
          <div className="mt-8 grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <p className="eyebrow">The Daily Stoic Wisdom Guided Journal</p>
              <h1 className="text-4xl md:text-6xl">100 Stoic questions to live with greater clarity</h1>
              <p className="max-w-xl text-lg text-muted-foreground">One question a day. Ten themes. A quiet place to think on paper.</p>
              <p className="font-serif text-3xl">{JOURNAL.priceLabel}</p>
              <BuyButton />
            </div>
            <img src={cover} alt="Cover of the Daily Stoic Wisdom Guided Journal" width={683} height={1024} fetchPriority="high" className="mx-auto w-64 rounded-lg shadow-[var(--shadow-phone)] md:w-full md:max-w-sm" />
          </div>
        </div>
      </section>

      <section className="section container-page">
        <p className="eyebrow">Inside the journal</p>
        <h2 className="mt-3 text-4xl md:text-5xl">Sample pages</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <img src={journalImage} alt="Open spread of the Stoic guided journal" width={800} height={800} loading="lazy" decoding="async" className="aspect-[3/4] w-full rounded-2xl object-cover" />
          {[2, 3].map((n) => (
            <div key={n} className="placeholder-slot flex aspect-[3/4] items-center justify-center p-6 text-center text-sm">
              Sample page {n}: add an image
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-secondary">
        <div className="container-page">
          <p className="eyebrow">10 themes</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Ten questions in each</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {THEMES.map((t, i) => (
              <li key={t} className="card-soft p-5">
                <span className="font-serif text-2xl text-terracotta-ink">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-medium">{t}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10"><BuyButton /></div>
        </div>
      </section>

      <div className="container-page max-w-3xl">
        <AppDownloadCard placement="guided_journal" title="Pair it with the app" />
      </div>
    </>
  );
}
