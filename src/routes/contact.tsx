import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";
import { COMPANY, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: `Contact Support | ${SITE_NAME}`,
      description: `Questions, feedback or help with Premium? Email the ${SITE_NAME} team at ${SUPPORT_EMAIL}.`,
      path: "/contact/",
    }),
  component: () => (
    <SimplePage title="Contact" path="/contact/" eyebrow="We read every email">
      <p>Questions, feedback, or trouble with Premium? Write to us and a real person at {COMPANY} in Stockholm will reply.</p>
      <p className="not-prose">
        <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-primary !no-underline !text-primary-foreground">{SUPPORT_EMAIL}</a>
      </p>
      <p>To manage or cancel a subscription, use your App Store or Google Play account settings.</p>
    </SimplePage>
  ),
});
