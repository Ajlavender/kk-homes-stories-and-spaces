import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { AreaLinks } from "@/components/site/AreaLinks";
import { Faqs } from "@/components/site/Faqs";
import {
  ActionLink,
  Breadcrumbs,
  ClosingInvite,
  PageHero,
  Reveal,
  SectionHeader,
  TextLink,
} from "@/components/site/primitives";
import { Reviews, reviewsQuery } from "@/components/site/Reviews";
import { areaBuying, areaSelling, getArea } from "@/content/areas";
import { site } from "@/content/site";
import { jsonLd, seo, teamLd } from "@/lib/seo";

export const Route = createFileRoute("/service-areas/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    const area = getArea(params.slug);
    if (!area) throw notFound();
    await context.queryClient.ensureQueryData(reviewsQuery);
    // Only what the head needs travels with the page; the component reads the full record itself.
    return { name: area.name, place: area.place, title: area.metaTitle, description: area.metaDescription };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          ...seo({ title: "Page unavailable", description: "This page could not be shown." }),
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: seo({ title: loaderData.title, description: loaderData.description }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Real estate in ${loaderData.place}: buying and selling homes`,
          serviceType: "Real estate",
          description: loaderData.description,
          provider: teamLd,
          areaServed: { "@type": "Place", name: `${loaderData.place}, Canada` },
        }),
      ],
    };
  },
  notFoundComponent: AreaNotFound,
  component: AreaPage,
});

function AreaNotFound() {
  return (
    <section className="theme-dark flex min-h-[80svh] items-end">
      <div className="shell pt-40 pb-20">
        <p className="eyebrow">Area not found</p>
        <h1 className="display-page mt-6">We don’t have a page for that one.</h1>
        <p className="lede mt-6 max-w-xl text-muted-foreground">
          It doesn’t mean we don’t work there. Have a look at where we do, or just ask.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ActionLink to="/service-areas">Service areas</ActionLink>
          <ActionLink to="/contact" variant="outline">
            Get in touch
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

function AreaPage() {
  const { slug } = Route.useParams();
  const area = getArea(slug);
  if (!area) return <AreaNotFound />;
  const { name } = area;

  return (
    <>
      <PageHero
        eyebrow={`Real estate in ${area.place}`}
        title={area.headline}
        image={area.image}
        {...(area.imagePosition ? { imagePosition: area.imagePosition } : {})}
        lead={
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Service areas", to: "/service-areas" }, { label: name }]}
          />
        }
      >
        {area.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="text-[0.9375rem]">
          Kevin Kingma and Levi Kap, Sales Representatives, {site.brokerage}.
        </p>
      </PageHero>

      <section className="theme-light section-y" aria-labelledby="area-moves">
        <div className="shell">
          <SectionHeader
            id="area-moves"
            eyebrow={`Buying and selling in ${name}`}
            title={
              <>
                Whichever side of the sign <em>you’re on.</em>
              </>
            }
          />
          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-8 lg:mt-20">
            <Reveal className="border-t border-foreground pt-8">
              <h3 className="display-sub">Buying a home in {name}</h3>
              <div className="mt-5 space-y-4 text-muted-foreground">
                {areaBuying(name).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7">
                <TextLink to="/buying">About buying with us</TextLink>
              </div>
            </Reveal>
            <Reveal className="border-t border-foreground pt-8" delay={100}>
              <h3 className="display-sub">Selling your home in {name}</h3>
              <div className="mt-5 space-y-4 text-muted-foreground">
                {areaSelling(name).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7">
                <TextLink to="/selling">About selling with us</TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="theme-charcoal section-y" aria-labelledby="area-local">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">{area.local.eyebrow}</p>
            <h2 id="area-local" className="display-section mt-6">
              {area.local.title}
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-muted-foreground lg:col-span-5 lg:col-start-8" delay={120}>
            {area.local.body.map((p, i) => (
              <p key={p} className={i === 0 ? "lede text-foreground" : undefined}>
                {p}
              </p>
            ))}
            <div className="pt-3">
              <TextLink to={area.local.link.to}>{area.local.link.label}</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Reviews id="area-reviews" className="theme-purple" compact />

      <Faqs
        id="area-questions"
        title={
          <>
            {`Real estate in ${name},`} <em>answered plainly.</em>
          </>
        }
        items={area.faqs}
      />

      <section className="theme-charcoal section-y" aria-labelledby="area-nearby">
        <div className="shell">
          <SectionHeader
            id="area-nearby"
            eyebrow="Nearby"
            title={
              <>
                We work <em>down the road, too.</em>
              </>
            }
          >
            <p className="text-muted-foreground">
              {name === site.serviceArea[3] ? null : <>And across the rest of {site.serviceArea[3]}. </>}
              <Link to="/service-areas" className="underline underline-offset-4 hover:text-foreground">
                All service areas
              </Link>
            </p>
          </SectionHeader>
          <div className="mt-14 lg:mt-20">
            <AreaLinks exclude={area.slug} />
          </div>
        </div>
      </section>

      <ClosingInvite title={`Let’s talk ${name}.`} />
    </>
  );
}
