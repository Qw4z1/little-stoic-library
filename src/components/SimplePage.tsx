import type { ReactNode } from "react";
import { Breadcrumbs } from "./SiteChrome";

export function SimplePage({ title, path, eyebrow, children }: { title: string; path: string; eyebrow?: string; children: ReactNode }) {
  return (
    <div className="container-page max-w-3xl py-10 md:py-16">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
      <header className="mt-8 space-y-3">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="text-4xl md:text-6xl">{title}</h1>
      </header>
      <div className="prose-stoic mt-10">{children}</div>
    </div>
  );
}
