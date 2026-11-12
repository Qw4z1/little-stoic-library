import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/SimplePage";
import { COMPANY, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import { seo } from "@/lib/seo";
import { termsHtml } from "@/lib/legal";

export const Route = createFileRoute("/terms")({
  head: () =>
    seo({
      title: `Terms of Use | ${SITE_NAME}`,
      description: `The terms that apply when you use the ${SITE_NAME} app and website, provided by ${COMPANY}.`,
      path: "/terms/",
    }),
  component: () => (
    <SimplePage title="Terms of Use" path="/terms/">
      <div className="prose-stoic" dangerouslySetInnerHTML={{ __html: termsHtml }} />
      <p>Questions: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
    </SimplePage>
  ),
});
