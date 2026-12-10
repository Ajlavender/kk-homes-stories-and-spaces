import { createFileRoute } from "@tanstack/react-router";

import { AreaLinks } from "@/components/site/AreaLinks";
import { Faqs } from "@/components/site/Faqs";
import { ClosingInvite, PageHero, Reveal, SectionHeader, TextLink } from "@/components/site/primitives";
import { areas, areasFaqs } from "@/content/areas";
import { site } from "@/content/site";
import { jsonLd, seo, teamLd } from "@/lib/seo";

export const Route = createFileRoute("/service-areas/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Service Areas: Mount Brydges, Strathroy, London & Middlesex | K&K",
      description:
        "Where K&K Real Estate Team works: Mount Brydges, Strathroy, London and Middlesex County. Kevin Kingma and Levi Kap, Platinum Key Realty Inc., Brokerage.",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Residential real estate: buying and selling homes",
        serviceType: "Real estate",
        provider: teamLd,
        areaServed: areas.map((a) => ({ "@type": "Place", name: `${a.place}, Canada` })),
      }),
    ],
  }),
  component: ServiceAreas,
});

function ServiceAreas() {
  return (
    <>
      <PageHero eyebrow="Service areas in Middlesex County & London, Ontario" title="Where we work.">
        <p>
          We work with buyers and sellers in {site.serviceArea.slice(0, 3).join(", ")} and across{" "}
          {site.serviceArea[3]}. Pick your community for the details.
        </p>
      </PageHero>

      <section className="theme-light section-y" aria-labelledby="areas-list">
        <div className="shell">
          <SectionHeader
            id="areas-list"
            eyebrow="Communities we serve"
            title={
              <>
                Close to home, <em>wherever home is.</em>
              </>
            }
          />
          <div className="mt-14 lg:mt-20">
            <AreaLinks />
          </div>
        </div>
      </section>

      <section className="theme-charcoal section-y">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Not on the list?</p>
            <h2 className="display-section mt-6">
              Somewhere <em>in between?</em>
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-muted-foreground lg:col-span-5 lg:col-start-8" delay={120}>
            <p className="lede text-foreground">
              If your place sits between these, or a little past them, it’s worth asking.
            </p>
            <p>
              Tell us where you are and what you’re thinking about. If we’re not the right people for
              it, we’ll say so.
            </p>
            <div className="pt-3">
              <TextLink to="/real-estate">Buying, selling and available properties</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Faqs
        id="areas-questions"
        title={
          <>
            Where we work, <em>in short.</em>
          </>
        }
        items={areasFaqs}
      />

      <ClosingInvite />
    </>
  );
}
