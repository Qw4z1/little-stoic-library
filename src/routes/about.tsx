import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";
import { AppDownloadCard } from "@/components/StoreBadges";
import { COMPANY, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: `About Us — ${COMPANY}, Stockholm | ${SITE_NAME}`,
      description: `${SITE_NAME} is made by ${COMPANY}, a small indie team in Stockholm building calm, focused apps for everyday Stoic practice.`,
      path: "/about/",
    }),
  component: () => (
    <SimplePage title="About us" path="/about/" eyebrow="Our story">
      <p>
        Daily Stoic Wisdom began with a habit that never stuck. A passage from Marcus Aurelius read in
        the morning, forgotten before lunch. The book went back on the shelf and the day went back to
        being loud.
      </p>
      <p>
        So we put one short quote where you already look every day, on your home screen, and added one
        question to answer about it. That is the whole app: a quote, a prompt, and a place to keep the
        lines that stay with you.
      </p>
      <p>
        {COMPANY} is a small indie team in Stockholm, Sweden. We make one app and try to keep it calm.
        Nothing shouts for attention, and there is nothing to scroll.
      </p>
      <p>
        The writing on this site comes from the same place as the app: notes kept while using it, and
        the questions we wanted to be asked. If something here helps on an ordinary day, that is the
        point.
      </p>
      <p>
        Questions, feedback, or a quote you think we have missed: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <AppDownloadCard placement="about" />
    </SimplePage>
  ),
});
