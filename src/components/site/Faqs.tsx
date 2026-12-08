import type { AreaFaq } from "@/content/areas";

import { Reveal, TextLink } from "./primitives";

/** Plain questions with short, direct answers, always visible in the page. */
export function Faqs({ id, title, items }: { id: string; title: React.ReactNode; items: AreaFaq[] }) {
  return (
    <section className="theme-light section-y" aria-labelledby={id}>
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Common questions</p>
          <h2 id={id} className="display-section mt-6">
            {title}
          </h2>
        </Reveal>
        <div className="border-b border-border lg:col-span-7 lg:col-start-6">
          {items.map((f) => (
            <Reveal key={f.q} className="border-t border-border py-8">
              <h3 className="display-sub">{f.q}</h3>
              <p className="mt-4 max-w-2xl text-muted-foreground">{f.a}</p>
              {f.link ? (
                <div className="mt-5">
                  <TextLink to={f.link.to}>{f.link.label}</TextLink>
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
