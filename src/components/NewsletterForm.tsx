import { useState, type FormEvent } from "react";
import { NEWSLETTER, STATS } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "pending">("idle");
  const connected = !!NEWSLETTER.action;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    trackEvent("newsletter_submit", { page: window.location.pathname });
    if (!connected) {
      e.preventDefault();
      setStatus("pending");
    }
  }

  return (
    <form
      action={NEWSLETTER.action || undefined}
      method={NEWSLETTER.method}
      onSubmit={onSubmit}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          name={NEWSLETTER.emailFieldName}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="h-12 flex-1 rounded-full border border-input bg-card px-5 text-base text-foreground placeholder:text-muted-foreground"
        />
        <button type="submit" className="btn-primary h-12">Send me day 1</button>
      </div>
      <p className="text-sm opacity-80" aria-live="polite">
        {status === "pending"
          ? "Thanks! Sign-ups open very soon."
          : `Join ${STATS.newsletterReaders} readers. Unsubscribe anytime.`}
      </p>
    </form>
  );
}
