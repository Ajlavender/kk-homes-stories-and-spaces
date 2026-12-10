import { createFileRoute } from "@tanstack/react-router";

import { ActionAnchor, ClosingInvite, PageHero, Reveal, TextLink } from "@/components/site/primitives";
import { site } from "@/content/site";
import { registrants } from "@/content/team";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/properties")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Homes for Sale with Kevin Kingma & Levi Kap | K&K",
      description:
        "See Kevin Kingma’s and Levi Kap’s current listings with Platinum Key Realty Inc., Brokerage, or tell us what you’re looking for in Middlesex County.",
    }),
  }),
  component: Properties,
});

function Properties() {
  return (
    <>
      <PageHero eyebrow="Homes for sale with Kevin Kingma & Levi Kap" title="See what’s available.">
        <p>
          Our current listings live on our {site.brokerage} pages, where prices, photos and status are
          always up to date. Rather than copy them here and risk showing you something that has
          already sold, we’ll send you straight to the source.
        </p>
      </PageHero>

      <section className="theme-light section-y">
        <div className="shell">
          <ul className="grid gap-12 md:grid-cols-2 md:gap-8">
            {registrants.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={i * 100} className="border-t border-foreground pt-8">
                <p className="eyebrow">{m.role}</p>
                <h2 className="display-section mt-5">
                  {m.name}’s <em>listings</em>
                </h2>
                <p className="mt-5 max-w-md text-muted-foreground">
                  Current and recent listings for {m.fullName} on the {site.brokerage} website.
                </p>
                {m.profileUrl ? (
                  <div className="mt-8">
                    <ActionAnchor href={m.profileUrl} external>
                      View {m.name}’s listings
                    </ActionAnchor>
                  </div>
                ) : null}
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-20 grid gap-8 border-t border-border pt-10 lg:mt-28 lg:grid-cols-12">
            <h2 className="display-sub italic lg:col-span-5">Looking for something in particular?</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-muted-foreground">
                Tell us the area, the kind of place and anything that’s a must-have. We hear about a lot
                of homes around here and we’re glad to keep an eye out for you.
              </p>
              <div className="mt-6">
                <TextLink to="/buying">Tell us what you’re looking for</TextLink>
              </div>
            </div>
          </Reveal>

          <p className="mt-16 max-w-3xl text-sm text-muted-foreground">
            Listing information is provided by {site.brokerage} on its own website. This site does not
            display or reproduce MLS® listing data. The trademarks MLS®, Multiple Listing Service® and
            the associated logos are owned by The Canadian Real Estate Association (CREA) and identify
            the quality of services provided by real estate professionals who are members of CREA.
          </p>
        </div>
      </section>

      <ClosingInvite />
    </>
  );
}
