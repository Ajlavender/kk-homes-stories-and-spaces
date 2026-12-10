import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero, Reveal } from "@/components/site/primitives";
import { site, telHref } from "@/content/site";
import { registrants } from "@/content/team";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Contact K&K Real Estate Team: Kevin, Levi & Kate",
      description:
        "Call, email or send a note to K&K Real Estate Team at Platinum Key Realty Inc., Brokerage. Buying, selling, a question about the market or just saying hello.",
    }),
  }),
  component: Contact,
});

const linkClass = "underline underline-offset-4 transition-colors hover:text-accent-text";

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact K&K Real Estate Team" title="Good to meet you.">
        <p>
          Call, text, email or fill in the form. Whatever’s easiest. There’s no script on our end and no
          pressure on yours.
        </p>
      </PageHero>

      <section className="theme-light section-y">
        <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="eyebrow">Reach us directly</h2>
              <ul className="mt-8">
                {registrants.map((m) => (
                  <li key={m.slug} className="border-t border-border py-7">
                    <p className="display-sub">{m.fullName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                    <p className="mt-4 flex flex-col gap-2 text-[1.0625rem]">
                      {m.phone ? (
                        <a href={telHref(m.phone)} className={linkClass}>
                          {m.phone}
                        </a>
                      ) : null}
                      {m.email ? (
                        <a href={`mailto:${m.email}`} className={`${linkClass} break-all`}>
                          {m.email}
                        </a>
                      ) : null}
                      {m.profileUrl ? (
                        <a href={m.profileUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-[0.9375rem] text-muted-foreground`}>
                          Brokerage profile<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : null}
                    </p>
                  </li>
                ))}
                <li className="border-y border-border py-7">
                  <p className="display-sub">{site.brokerage}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Office</p>
                  <p className="mt-4 text-[1.0625rem]">
                    <a href={telHref(site.brokeragePhone)} className={linkClass}>
                      {site.brokeragePhone}
                    </a>
                  </p>
                </li>
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="eyebrow">Elsewhere</h2>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[1.0625rem]">
                <li>
                  <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Facebook<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                {site.social.instagram ? (
                  <li>
                    <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      Instagram<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ) : null}
                <li>
                  <a href={site.social.google} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Google reviews<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="display-section">
              Send us <em>a note.</em>
            </h2>
            <p className="mt-5 mb-12 max-w-lg text-muted-foreground">
              A name, a way to reach you and a few words is all we need.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
