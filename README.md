# Daily Stoic Wisdom

Build a new marketing website for my mobile app "Daily Stoic Wisdom" (iOS + Android), replacing the current WordPress site at https://dailystoicwisdom.app. The site has two jobs: (1) get visitors to download the app, (2) rank in Google through the blog. Keep the name "Daily Stoic Wisdom" exactly.

## Tech and SEO requirements (non-negotiable)
- Every page must be server-side rendered or prerendered (use TanStack Start). Blog content must be in the initial HTML, not loaded client-side.
- Unique <title>, meta description, canonical URL, Open Graph and Twitter tags on every page.
- Generate sitemap.xml and robots.txt.
- JSON-LD schema: SoftwareApplication on the homepage, Article on every post (with author, datePublished, dateModified), FAQPage on the FAQ, BreadcrumbList on posts and hubs.
- Keep ALL existing URLs exactly as they are, including the trailing slash (list below). Do not move posts under /blog/.
- Mobile first. Lighthouse 90+ on performance, SEO and accessibility. Images lazy-loaded with descriptive alt text.

## Brand and visuals
- Keep the same general color scheme as the current site. Open https://dailystoicwisdom.app and sample its palette (background, text, accent, button colors). If you can't access it, derive the palette from the app icon below.
- Calm, timeless, premium feel: generous white space, a classic serif for headlines, a clean sans-serif for body text.
- Download every image below into the project and serve it locally (the WordPress site will be shut down, so do not hotlink):
  - App icon / logo: https://dailystoicwisdom.app/wp-content/uploads/2025/02/Daily-Stoic-icon-1024x1024-1.png
  - App Store badge: https://dailystoicwisdom.app/wp-content/uploads/2024/07/appstore.png
  - Google Play badge: https://dailystoicwisdom.app/wp-content/uploads/2024/07/playstore.png
  - App screenshot (hero): https://dailystoicwisdom.app/wp-content/uploads/2025/02/Screenshot-2025-02-19-at-08.19.37.png
  - Quote image 1: https://dailystoicwisdom.app/wp-content/uploads/2024/07/photo_2024-07-08-16.21.41-1024x1024.jpeg
  - Quote image 2: https://dailystoicwisdom.app/wp-content/uploads/2024/07/photo_2024-07-08-16.23.13-1024x1024.jpeg
  - Guided Journal cover: https://dailystoicwisdom.app/wp-content/uploads/2025/03/dailystoiccover-683x1024.jpg
  - Guided Journal image: https://dailystoicwisdom.app/wp-content/uploads/2024/07/1024.png

## Store links
- App Store: https://apps.apple.com/us/app/daily-stoic-wisdom-quotes/id6502435057
- Google Play: https://play.google.com/store/apps/details?id=se.sabumbi.dailystoic.wisdom
- Detect the visitor's device: show the matching badge first and larger on iOS/Android; show both on desktop.
- Track every badge click as an analytics event with the page it came from.

## Homepage, top to bottom
1. Hero. H1: "Calm in a chaotic world. One Stoic idea a day." Subline: "Daily quotes from Marcus Aurelius, Seneca and Epictetus on your home screen, plus one reflection prompt to make them stick." Primary CTA = store badge(s). Directly under the badges: "★ 4.7 on the App Store · ★ 4.5 on Google Play · 10,000+ downloads". Hero visual: the app screenshot in a phone frame.
2. Proof strip: 4.7★ iOS · 4.5★ Android · 10K+ downloads · 900+ newsletter readers.
3. How it works (3 steps, one visual each): Read today's quote on your widget → Answer one Stoic reflection prompt → Save and share the quotes that move you. Use the two quote images here.
4. Benefits by moment of the day: Morning (set your intention), Under pressure (focus on what you control), Evening (review your day). Each card shows an example reflection prompt.
5. Categories: Mindfulness, Personal Growth, Wisdom & Knowledge, Resilience, Virtue, Inner Peace, as benefit cards.
6. The voices: Marcus Aurelius, Seneca, Epictetus, Zeno of Citium, and modern voices such as Ryan Holiday. Philosopher names link to their hub pages.
7. Reviews: 3 cards with real store reviews (name, platform, stars). Use one real review: "I really like this. The quotes are different to others" (Donielle, Google Play), and two clearly marked empty slots for me to fill.
8. Free vs Premium: Free = daily quote, widget, one reflection prompt a day, favorites. Premium = unlimited prompt changes, unlimited collections, premium wallpapers and fonts. Do NOT show any prices (they vary by market). Instead: "Free to start. Upgrade to Premium monthly, yearly or once for life. See today's price in the App Store or Google Play." Add the line "Built by a small indie team in Stockholm."
9. Guided Journal teaser: cover image, "100 Stoic questions to live with greater clarity", link to /guided-journal/.
10. Start here: 3 featured guides linking to /how-to-start-your-stoic-journey-ancient-wisdom-for-modern-life/, /5-stoic-hacks-for-crushing-anxiety-ancient-wisdom-for-modern-stress/ and /memento-mori-the-surprising-stoic-secret-to-living-fully/.
11. Newsletter: "Get the free 7-day Stoic starter course" with an email field. Build the form so I can connect my email provider later; show "Join 900+ readers".
12. FAQ: Is it free? (Free to start; Premium is optional.) Do I need an account? (No, you can use it without one.) Which devices? (iPhone, iPad, Android, Apple silicon Mac.) What data do you collect? How do I cancel Premium? Who makes it? (Sabumbi AB, Stockholm.)
13. Footer: About, Privacy Policy, Terms, Contact (support@sabumbi.se), Blog, Guided Journal, both badges. No links that point to "#"; omit social icons until I give you real URLs.
On mobile, show a sticky "Get the app" bar once the hero scrolls out of view.

## Other pages
- /guided-journal/: rebuild the existing journal page. Hero with cover, title, a price placeholder, 3 sample-page slots, the 10 themes (Virtue & Character, Control & Acceptance, Emotions & Mindset, Purpose & Meaning, Resilience & Adversity, Gratitude & Contentment, Relationships & Social Life, Mortality & Perspective, Daily Habits & Actions, Wisdom & Learning), one buy button (link placeholder), and an app cross-sell.
- /about/: the indie story of Sabumbi AB in Stockholm (placeholder copy I will edit).
- /privacy-policy/ and /terms/: pages with placeholder text for me to paste.
- /contact/: support@sabumbi.se.

## Blog
- Store posts as markdown files with frontmatter: title, slug, date, updated, author, description, hub, featuredImage. Make it easy for me to paste in post bodies later.
- I will supply the post texts myself. For now, create one markdown file per existing post (list below) with the title, slug, date and hub filled in and a short placeholder body. Do not invent article content.
- /blog/ index: newest first, 12 per page, filter chips per hub.
- Post template: H1, author box (name, photo, short bio: placeholder), published and updated dates, table of contents for long posts, an app download card after the first section and again at the end (badges + rating), a "Try this today" box with one reflection prompt, 3 related posts from the same hub, breadcrumb.
- Hub pages that list their posts with a short intro (placeholder copy):
  - Topics, at /topics/<slug>/: getting-started, resilience, memento-mori, simplicity, money-and-work, relationships
  - Philosophers, at /philosophers/<slug>/: marcus-aurelius, seneca, epictetus, zeno, cynics

## Existing posts (keep each URL exactly as https://dailystoicwisdom.app/<slug>/), with title, date and hub
getting-started:
- how-to-start-your-stoic-journey-ancient-wisdom-for-modern-life | How to Start Your Stoic Journey: Ancient Wisdom for Modern Life | 2024-07-29
- modern-stoicism-ancient-wisdom-for-contemporary-challenges | Modern Stoicism: Ancient Wisdom for Contemporary Challenges | 2024-07-29
- embracing-stoic-wisdom-your-path-to-a-virtuous-and-fulfilling-life | Embracing Stoic Wisdom: Your Path to a Virtuous and Fulfilling Life | 2024-07-09
- embracing-modern-stoicism-insights-from-contemporary-stoic-thinkers | Embracing Modern Stoicism: Insights from Contemporary Stoic Thinkers | 2024-08-14
- 5-mind-blowing-stoic-hacks-that-will-transform-your-life-overnight | 5 Mind-Blowing Stoic Hacks That Will Transform Your Life Overnight | 2024-07-10
- stoic-wisdom-at-your-fingertips-unleashing-ancient-philosophy-with-modern-apps | Stoic Wisdom at Your Fingertips: Unleashing Ancient Philosophy with Modern Apps | 2024-08-01
- unlock-your-potential-how-daily-stoic-quotes-app-can-transform-your-life | Unlock Your Potential: How Daily Stoic Quotes App Can Transform Your Life | 2024-10-09
- stoicism-and-affirmations-ancient-wisdom-meets-modern-practice | Stoicism and Affirmations: Ancient Wisdom Meets Modern Practice | 2024-07-11
resilience:
- when-everything-falls-apart-how-stoicism-becomes-your-anchor | When Everything Falls Apart: How Stoicism Becomes Your Anchor | 2025-06-04
- how-to-be-brave-with-stoicism | How To Be Brave With Stoicism | 2024-09-14
- unleashing-your-inner-warrior-stoic-courage-in-everyday-life | Unleashing Your Inner Warrior: Stoic Courage in Everyday Life | 2024-07-09
- 5-stoic-hacks-for-crushing-anxiety-ancient-wisdom-for-modern-stress | 5 Stoic Hacks for Crushing Anxiety: Ancient Wisdom for Modern Stress | 2024-07-09
- finding-peace-when-your-candidate-loses-a-stoic-guide-to-2024-election-season | Finding Peace When Your Candidate Loses: A Stoic Guide to 2024 Election Season | 2024-11-06 (do not feature this one anywhere)
memento-mori:
- the-timeless-symbolism-of-memento-mori | The Timeless Symbolism of Memento Mori | 2024-08-13
- memento-mori-the-surprising-stoic-secret-to-living-fully | Memento Mori: The Surprising Stoic Secret to Living Fully | 2024-07-10
simplicity:
- finding-freedom-in-a-modern-world-with-stoic-simplicity | Finding Freedom in a Modern World with Stoic Simplicity | 2024-07-29
- radical-simplicity-finding-freedom-in-a-world-of-excess | Radical Simplicity: Finding Freedom in a World of Excess | 2024-07-29
- finding-balance-the-stoic-art-of-temperance-in-modern-life | Finding Balance: The Stoic Art of Temperance in Modern Life | 2024-07-09
money-and-work:
- the-stoic-path-to-wealth | The Stoic Path To Wealth | 2025-01-23
- the-stoics-guide-to-financial-freedom-ancient-lessons-on-wealth-and-happiness | The Stoic's Guide to Financial Freedom: Ancient Lessons on Wealth and Happiness | 2024-07-29
- the-stoic-entrepreneur-ancient-wisdom-for-modern-business-part-1 | The Stoic Entrepreneur: Ancient Wisdom for Modern Business (Part 1) | 2024-07-29
- the-stoic-entrepreneur-ancient-wisdom-for-modern-business-part-2 | The Stoic Entrepreneur: Ancient Wisdom for Modern Business (Part 2) | 2024-07-29
relationships:
- the-stoic-approach-to-relationships-building-meaningful-connections-in-a-fast-paced-world | The Stoic Approach to Relationships: Building Meaningful Connections in a Fast-Paced World | 2024-07-29
- stoicism-and-empathy-the-compassionate-heart-of-ancient-wisdom | Stoicism and Empathy: The Compassionate Heart of Ancient Wisdom | 2024-07-29
philosophers/marcus-aurelius:
- marcus-aurelius-the-philosopher-emperors-enduring-legacy | Marcus Aurelius: The Philosopher Emperor's Enduring Legacy | 2024-07-10
philosophers/seneca:
- seneca-the-stoic-philosopher-who-shaped-an-empire | Seneca: The Stoic Philosopher Who Shaped an Empire | 2024-07-11
- letters-from-a-stoic-timeless-wisdom-for-modern-living | Letters from a Stoic: Timeless Wisdom for Modern Living | 2025-01-20
philosophers/epictetus:
- epictetus-the-slave-who-became-a-stoic-master | Epictetus: The Slave Who Became a Stoic Master | 2024-07-11
philosophers/zeno:
- the-shipwreck-that-created-stoicism-zenos-path-to-philosophy | The Shipwreck That Created Stoicism: Zeno's Path to Philosophy | 2025-01-27
- a-portrait-of-the-stoic-zeno-of-citium | A portrait of the stoic Zeno of Citium | 2024-08-13
philosophers/cynics:
- crates-the-cynic-the-laughing-philosopher-who-taught-us-freedom-through-simplicity | Crates the Cynic: The Laughing Philosopher Who Taught Us Freedom Through Simplicity | 2025-01-30
- diogenes-the-barrel-dwelling-philosopher | Diogenes: The Barrel-Dwelling Philosopher | 2024-07-29

Also keep /blog/ and /guided-journal/ at their current URLs.

## Copy rules
- Spell it "Ryan Holiday" (one L).
- Benefits over features; short sentences; no hype phrases like "ignite your inner fire".
- Use only the real numbers given above; never invent ratings, reviews, prices or download counts.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://little-stoic-library.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ba1d55ed-0783-40cc-acc2-01bbdef46251).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
