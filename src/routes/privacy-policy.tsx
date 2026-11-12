import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";
import { COMPANY, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import { seo } from "@/lib/seo";
import { privacyHtml } from "@/lib/legal";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    seo({
      title: `Privacy Policy | ${SITE_NAME}`,
      description: `How ${COMPANY} handles your data in the ${SITE_NAME} app and on this website.`,
      path: "/privacy-policy/",
    }),
  component: () => (
    <SimplePage title="Privacy Policy" path="/privacy-policy/">
      <div className="prose-stoic" dangerouslySetInnerHTML={{ __html: privacyHtml }} />
      <p>Questions about privacy: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
    </SimplePage>
  ),
});
