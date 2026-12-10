import { createFileRoute, Link } from "@tanstack/react-router";

import { AreaLinks } from "@/components/site/AreaLinks";
import { Arrow, ClosingInvite, PageHero, Reveal, SectionHeader, TextLink } from "@/components/site/primitives";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/real-estate")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Real Estate in Mount Brydges, Strathroy & London | K&K",
      description:
        "Buying, selling or just looking? Real estate with real people: Kevin Kingma and Levi Kap, Sales Representatives with Platinum Key Realty Inc., Brokerage.",
    }),
  }),
  component: RealEstate,
});

const paths = [
  {
    to: "/buying",
    title: "Buying",
    headline: "Finding somewhere that feels like home.",
    text: "First home or fifth, we’ll help you figure out what matters, look at places properly and make a sensible offer.",
    cta: "About buying with us",
  },
  {
    to: "/selling",
    title: "Selling",
    headline: "Let’s give your home the attention it deserves.",
    text: "An honest opinion on price, real work on presentation and regular updates the whole way through.",
    cta: "About selling with us",
  },
  {
    to: "/properties",
    title: "Properties",
    headline: "See what’s available.",
    text: "Kevin and Levi’s current listings are kept up to date on their brokerage pages. We’ll point you straight there.",
    cta: "View available properties",
  },
] as const;

function RealEstate() {
  return (
    <>
      <PageHero eyebrow="Real estate in Mount Brydges, Strathroy & London" title="Real estate with real people.">
        <p>
          We work across {site.serviceArea.slice(0, 3).join(", ")} and the rest of {site.serviceArea[3]}.
          Wherever you are in the process, there’s no sales pitch here. Pick where you’d like to start.
        </p>
      </PageHero>

      <section className="theme-light section-y">
        <div className="shell">
          <ul>
            {paths.map((p, i) => (
              <Reveal as="li" key={p.to} delay={i * 80}>
                <Link
                  to={p.to}
                  className="group grid gap-6 border-t border-border py-12 lg:grid-cols-12 lg:gap-8 lg:py-16"
                >
                  <p className="eyebrow lg:col-span-2 lg:pt-3">
                    {String(i + 1).padStart(2, "0")} · {p.title}
                  </p>
                  <h2 className="display-section transition-colors duration-300 group-hover:text-accent-text lg:col-span-6">
                    {p.headline}
                  </h2>
                  <div className="lg:col-span-4">
                    <p className="text-muted-foreground">{p.text}</p>
                    <span className="mt-6 inline-flex items-center gap-3 border-b border-current pb-1 text-[0.9375rem] font-medium">
                      {p.cta} <Arrow />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-charcoal section-y">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">What to expect</p>
            <h2 className="display-section mt-6">
              We just like working with <em>good people.</em>
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-muted-foreground lg:col-span-5 lg:col-start-8" delay={120}>
            <p className="lede text-foreground">
              First-time buyer or tenth sale, it makes no difference to us.
            </p>
            <p>
              What matters is that we’re on the same team. You ask questions, we give you real answers
              and we make the decisions together.
            </p>
            <p>
              We won’t promise you a price or a timeline we can’t stand behind. We will promise to tell
              you what we think and to put in the work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="theme-light section-y" aria-labelledby="real-estate-areas">
        <div className="shell">
          <SectionHeader
            id="real-estate-areas"
            eyebrow="Where we work"
            title={
              <>
                Close to home, <em>wherever home is.</em>
              </>
            }
          >
            <TextLink to="/service-areas">All service areas</TextLink>
          </SectionHeader>
          <div className="mt-14 lg:mt-20">
            <AreaLinks />
          </div>
        </div>
      </section>

      <ClosingInvite />
    </>
  );
}
