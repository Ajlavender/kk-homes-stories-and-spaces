import { Link } from "@tanstack/react-router";

import { areas } from "@/content/areas";

import { Arrow, Reveal } from "./primitives";

/** Rows linking to each community page. Sits inside a section; the page supplies the heading. */
export function AreaLinks({ exclude }: { exclude?: string }) {
  const list = areas.filter((a) => a.slug !== exclude);
  return (
    <ul className="border-b border-border">
      {list.map((a, i) => (
        <Reveal as="li" key={a.slug} delay={i * 90}>
          <Link
            to="/service-areas/$slug"
            params={{ slug: a.slug }}
            className="group grid gap-3 border-t border-border py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9"
          >
            <span className="font-display text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-tight transition-colors duration-300 group-hover:text-accent-text md:col-span-5">
              {a.name}
            </span>
            <span className="text-muted-foreground md:col-span-6">{a.blurb}</span>
            <span className="flex items-center gap-3 text-[0.9375rem] font-medium md:col-span-1 md:justify-end">
              <span className="md:sr-only">Real estate in {a.name}</span>
              <Arrow />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
