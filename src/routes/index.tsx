import { Link, createFileRoute } from "@tanstack/react-router";
import screenshot from "@/assets/app-screen-widget.webp";
import shareImage from "@/assets/app-screenshot.webp";
import quote1 from "@/assets/quote-1.webp";
import quote2 from "@/assets/quote-2.webp";
import journalCover from "@/assets/journal-cover.webp";
import { RatingLine, StoreBadges } from "@/components/StoreBadges";
import { StickyAppBar } from "@/components/SiteChrome";
import { PostGrid } from "@/components/PostCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getFeatured } from "@/lib/posts";
import { APP_STORE_URL, COMPANY, PLAY_STORE_URL, SITE_NAME, STATS, SUPPORT_EMAIL, absUrl } from "@/lib/site";
import { seo } from "@/lib/seo";

const FAQ: { q: string; a: string }[] = [
  { q: "Is it free?", a: "Yes, it is free to start. Premium is optional. You can upgrade monthly, yearly or once for life. See today's price in the App Store or Google Play." },
  { q: "Do I need an account?", a: "No. You can use Daily Stoic Wisdom without creating an account." },
  { q: "Which devices does it work on?", a: "iPhone, iPad, Android and Apple silicon Mac." },
  { q: "What data do you collect?", a: "[Placeholder: describe what data the app collects and why.] Full details are in our Privacy Policy." },
  { q: "How do I cancel Premium?", a: "Subscriptions are managed by Apple or Google. On iPhone or iPad, open Settings, tap your name, then Subscriptions. On Android, open Google Play, tap your profile, then Payments & subscriptions. A lifetime purchase is a one-time payment, so there is nothing to cancel." },
  { q: "Who makes it?", a: `${COMPANY}, a small indie team in Stockholm, Sweden. Questions? Email ${SUPPORT_EMAIL}.` },
];

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: `${SITE_NAME} — Daily Stoic Quotes & Reflection App`,
      description:
        "Daily quotes from Marcus Aurelius, Seneca and Epictetus on your home screen, plus one reflection prompt a day. Free on iPhone, iPad, Mac and Android.",
      path: "/",
      image: shareImage,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: SITE_NAME,
          operatingSystem: "iOS, iPadOS, macOS, Android",
          applicationCategory: "LifestyleApplication",
          url: absUrl("/"),
          downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: COMPANY },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    }),
  component: Home,
});

const STEPS = [
  { title: "Read today's quote on your widget", text: "No app to open. Wisdom waits on your home screen.", img: quote1, alt: "Stoic quote card shown in the Daily Stoic Wisdom app" },
  { title: "Answer one Stoic reflection prompt", text: "One question. One honest answer. Two minutes.", img: null, alt: "" },
  { title: "Save and share the quotes that move you", text: "Build collections. Send a line to a friend who needs it.", img: quote2, alt: "Shareable Stoic quote image from the Daily Stoic Wisdom app" },
];

const MOMENTS = [
  { time: "Morning", title: "Set your intention", prompt: "What kind of person do I want to be today?" },
  { time: "Under pressure", title: "Focus on what you control", prompt: "Which part of this is up to me, and which is not?" },
  { time: "Evening", title: "Review your day", prompt: "What did I do well today, and what will I do better tomorrow?" },
];

const CATEGORIES = [
  { name: "Mindfulness", text: "Notice the moment before you react." },
  { name: "Personal Growth", text: "Get a little better each day." },
  { name: "Wisdom & Knowledge", text: "See things as they are." },
  { name: "Resilience", text: "Bend without breaking." },
  { name: "Virtue", text: "Act well, whatever happens." },
  { name: "Inner Peace", text: "Quiet the noise you can't control." },
];

const VOICES: { name: string; note: string; href?: string }[] = [
  { name: "Marcus Aurelius", note: "Emperor, Meditations", href: "/philosophers/marcus-aurelius/" },
  { name: "Seneca", note: "Statesman, Letters", href: "/philosophers/seneca/" },
  { name: "Epictetus", note: "Teacher, Discourses", href: "/philosophers/epictetus/" },
  { name: "Zeno of Citium", note: "Founder of Stoicism", href: "/philosophers/zeno/" },
  { name: "Ryan Holiday", note: "Modern voice" },
];

const REVIEWS: ({ name: string; platform: string; text: string; stars: number | null } | null)[] = [
  { name: "Donielle", platform: "Google Play", text: "I really like this. The quotes are different to others", stars: null },
  null,
  null,
];

function Home() {
  const featured = getFeatured();
  return (
    <>
      {/* 1. Hero */}
      <section id="hero" className="hero-bg">
        <div className="container-page grid items-center gap-12 py-12 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div className="space-y-6" id="download">
            <p className="eyebrow">For iPhone, iPad, Mac and Android</p>
            <h1 className="text-[2.6rem] leading-[1.05] md:text-7xl">Calm in a chaotic world. <em className="text-terracotta-ink">One Stoic idea a day.</em></h1>
            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
              Daily quotes from Marcus Aurelius, Seneca and Epictetus on your home screen, plus one reflection prompt to make them stick.
            </p>
            <StoreBadges placement="hero" />
            <RatingLine />
          </div>
          <div className="mx-auto w-full max-w-[17rem] md:max-w-[19rem]">
            <div className="phone-frame">
              <img src={screenshot} alt="Daily Stoic Wisdom widget showing a quote on an iPhone home screen" width={348} height={800} fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Proof */}
      <section aria-label="App ratings and readers" className="border-y border-border bg-card">
        <dl className="container-page grid grid-cols-2 gap-6 py-8 text-center md:grid-cols-4">
          {[
            [`${STATS.iosRating}★`, "iOS rating"],
            [`${STATS.androidRating}★`, "Android rating"],
            [STATS.downloadsShort, "downloads"],
            [STATS.newsletterReaders, "newsletter readers"],
          ].map(([v, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="font-serif text-3xl md:text-4xl">{v}</dd>
              <dd className="text-sm text-muted-foreground">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. How it works */}
      <section className="section container-page">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">Two minutes a day. That's the whole habit.</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-4">
              {s.img ? (
                <img src={s.img} alt={s.alt} width={800} height={800} loading="lazy" decoding="async" className="aspect-square w-full rounded-2xl object-cover" />
              ) : (
                <div className="flex aspect-square w-full flex-col justify-center rounded-2xl bg-ink p-8 text-ink-foreground">
                  <p className="eyebrow !text-sand">Today's reflection</p>
                  <p className="mt-4 font-serif text-2xl leading-snug md:text-3xl">"What is one thing you're worrying about that is outside your control?"</p>
                </div>
              )}
              <p className="font-serif text-lg text-terracotta-ink">Step {i + 1}</p>
              <h3 className="-mt-3 text-2xl">{s.title}</h3>
              <p className="text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Moments */}
      <section className="section bg-secondary">
        <div className="container-page">
          <p className="eyebrow">Through your day</p>
          <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">The right thought at the right moment.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {MOMENTS.map((m) => (
              <article key={m.time} className="card-soft flex flex-col gap-3 p-7">
                <p className="eyebrow">{m.time}</p>
                <h3 className="text-2xl">{m.title}</h3>
                <blockquote className="mt-2 border-l-2 border-terracotta pl-4 font-serif text-lg italic">{m.prompt}</blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Categories */}
      <section className="section container-page">
        <p className="eyebrow">Categories</p>
        <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">Choose what you need more of.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <div key={c.name} className="rounded-2xl border border-border p-6">
              <h3 className="text-2xl">{c.name}</h3>
              <p className="mt-2 text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Voices */}
      <section className="section bg-ink text-ink-foreground">
        <div className="container-page">
          <p className="eyebrow !text-sand">The voices</p>
          <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">2,000 years of tested advice.</h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-5">
            {VOICES.map((v) => (
              <li key={v.name} className="bg-ink p-6">
                {v.href ? (
                  <a href={v.href} className="font-serif text-2xl hover:text-sand hover:underline">{v.name}</a>
                ) : (
                  <span className="font-serif text-2xl">{v.name}</span>
                )}
                <p className="mt-1 text-sm opacity-75">{v.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm opacity-75">
            Plus the Cynics who came before: <a href="/philosophers/cynics/" className="underline hover:text-sand">Diogenes and Crates</a>.
          </p>
        </div>
      </section>

      {/* 7. Reviews */}
      <section className="section container-page">
        <p className="eyebrow">Reviews</p>
        <h2 className="mt-3 text-4xl md:text-5xl">From the stores.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) =>
            r ? (
              <figure key={i} className="card-soft flex flex-col gap-4 p-7">
                {r.stars && <p aria-label={`${r.stars} out of 5 stars`} className="text-terracotta">{"★".repeat(r.stars)}</p>}
                <blockquote className="font-serif text-xl leading-snug">"{r.text}"</blockquote>
                <figcaption className="mt-auto text-sm text-muted-foreground">{r.name} · {r.platform}</figcaption>
              </figure>
            ) : (
              <div key={i} className="placeholder-slot flex min-h-48 items-center justify-center p-7 text-center text-sm">
                Review slot {i + 1}: add a real store review (name, platform, stars).
              </div>
            ),
          )}
        </div>
      </section>

      {/* 8. Free vs Premium */}
      <section className="section bg-secondary">
        <div className="container-page">
          <p className="eyebrow">Free & Premium</p>
          <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">Free to start. Go deeper when you're ready.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { name: "Free", items: ["A new quote every day", "Home screen widget", "One reflection prompt a day", "Save your favorites"] },
              { name: "Premium", items: ["Unlimited prompt changes", "Unlimited collections", "Premium wallpapers", "Premium fonts"] },
            ].map((t) => (
              <div key={t.name} className={`rounded-2xl p-8 ${t.name === "Premium" ? "bg-ink text-ink-foreground" : "card-soft"}`}>
                <h3 className="text-3xl">{t.name}</h3>
                <ul className="mt-6 space-y-3">
                  {t.items.map((it) => (
                    <li key={it} className="flex gap-3"><span aria-hidden="true" className="text-terracotta">✓</span>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-muted-foreground">
            Free to start. Upgrade to Premium monthly, yearly or once for life. See today's price in the App Store or Google Play.
          </p>
          <p className="mt-2 font-serif text-lg italic">Built by a small indie team in Stockholm.</p>
        </div>
      </section>

      {/* 9. Journal */}
      <section className="section container-page">
        <div className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <img src={journalCover} alt="Cover of the Daily Stoic Wisdom Guided Journal" width={683} height={1024} loading="lazy" decoding="async" className="mx-auto w-56 rounded-lg shadow-[var(--shadow-phone)] md:w-full md:max-w-xs" />
          <div className="space-y-5">
            <p className="eyebrow">The Guided Journal</p>
            <h2 className="text-4xl md:text-5xl">100 Stoic questions to live with greater clarity</h2>
            <p className="max-w-lg text-muted-foreground">A printed companion to the app. Ten themes, one question at a time.</p>
            <Link to="/guided-journal/" className="btn-primary">See the journal</Link>
          </div>
        </div>
      </section>

      {/* 10. Start here */}
      <section className="section bg-secondary">
        <div className="container-page">
          <p className="eyebrow">Start here</p>
          <h2 className="mt-3 text-4xl md:text-5xl">New to Stoicism? Read these first.</h2>
          <div className="mt-12"><PostGrid posts={featured} /></div>
          <Link to="/blog/" className="btn-outline mt-10">All articles</Link>
        </div>
      </section>

      {/* 11. Newsletter */}
      <section className="section container-page">
        <div className="rounded-3xl bg-ink px-6 py-14 text-ink-foreground md:px-16">
          <p className="eyebrow !text-sand">Free email course</p>
          <h2 className="mt-3 max-w-xl text-4xl md:text-5xl">Get the free 7-day Stoic starter course</h2>
          <p className="mb-8 mt-4 max-w-lg opacity-80">One short lesson a day. Practical, not academic.</p>
          <NewsletterForm />
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="section container-page max-w-3xl" aria-labelledby="faq-heading">
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-heading" className="mt-3 text-4xl md:text-5xl">Questions</h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">
                {f.q}
                <span aria-hidden="true" className="text-2xl text-terracotta-ink transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">
                {f.a}
                {f.q.startsWith("What data") && <> <a href="/privacy-policy/" className="link-accent">Read the Privacy Policy</a>.</>}
              </p>
            </details>
          ))}
        </div>
      </section>

      <StickyAppBar targetId="hero" />
    </>
  );
}
