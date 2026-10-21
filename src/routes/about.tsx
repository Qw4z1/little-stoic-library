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
      <p>[Placeholder copy — edit this.] {SITE_NAME} is made by {COMPANY}, a small indie team in Stockholm, Sweden.</p>
      <p>[Placeholder] Why we started: a sentence or two about the moment Stoicism helped you, and why you wanted it on your home screen.</p>
      <p>[Placeholder] How we work: no ads, small team, built with care. Replace with your own words.</p>
      <p>Say hello: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
      <AppDownloadCard placement="about" />
    </SimplePage>
  ),
});
