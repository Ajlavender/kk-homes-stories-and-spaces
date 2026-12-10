import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero, Reveal, TextLink } from "@/components/site/primitives";
import { Reviews, reviewsQuery } from "@/components/site/Reviews";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/selling")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Selling Your Home in Mount Brydges, Strathroy & London | K&K",
      description:
        "Honest pricing guidance, hands-on preparation, proper photography and steady communication. How Kevin and Levi sell homes in Middlesex County.",
    }),
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery),
  component: Selling,
});

const steps = [
  ["The first conversation", "We come to you, walk through the house and listen. What’s prompting the move, what your timeline looks like and what you’re hoping for."],
  ["Pricing guidance", "We’ll show you what comparable homes nearby have actually sold for and tell you what we honestly think yours is worth. The decision is yours. Our job is to make sure it’s an informed one."],
  ["Getting it ready", "Lawn, porch, clutter, furniture, touch-ups. We’ll tell you what’s worth doing and what isn’t, and where we can, we’ll do it with you."],
  ["Photography and presentation", "We’re there for the shoot, moving the small things your eye would catch. If the seasons change while you’re listed, we update the photos."],
  ["Marketing", "Your listing, video and social posts are about your home. We like launching mid-week, when buyers are paying attention."],
  ["Showings", "We coordinate around your life, follow up after showings and pass along what we hear, good and bad."],
  ["Negotiation", "Offers are numbers on paper. We’ll help you respond with a clear head and keep the conversation going until there’s a deal you’re comfortable with, or there isn’t."],
  ["Communication throughout", "You’ll always know what’s happening. If you’re wondering, call. We pick up."],
] as const;

function Selling() {
  return (
    <>
      <PageHero eyebrow="Selling your home in Middlesex County" title="Let’s give your home the attention it deserves.">
        <p>
          You’ve put years into your home. Before it goes on the market, it deserves more than a few
          photos and a sign on the lawn.
        </p>
      </PageHero>

      <section className="theme-light section-y">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">What we do</p>
            <h2 className="display-section mt-6">
              Start to <em>finish.</em>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Every home is different, so what we take on varies. We’ll never promise a sale price or a
              timeline. We’ll promise the effort.
            </p>
            <div className="mt-8">
              <TextLink to="/how-we-work">More on how we work</TextLink>
            </div>
          </Reveal>
          <ol className="lg:col-span-7 lg:col-start-6">
            {steps.map(([title, text], i) => (
              <Reveal as="li" key={title} className="grid gap-3 border-t border-border py-8 sm:grid-cols-12 sm:gap-6">
                <span aria-hidden="true" className="font-display text-3xl italic text-accent-text sm:col-span-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="display-sub">{title}</h3>
                  <p className="mt-3 text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-purple section-y">
        <Reveal as="figure" className="shell">
          <blockquote className="max-w-5xl font-display text-[clamp(1.9rem,1.2rem+3.4vw,4.25rem)] italic leading-[1.1]">
            “People can do a good job. We want to do a great job.”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-5 text-[0.9375rem] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-12 bg-current" />
            Kevin Kingma, Sales Representative
          </figcaption>
        </Reveal>
      </section>

      <Reviews id="selling-reviews" className="theme-charcoal" compact />

      <section className="theme-light section-y" aria-labelledby="selling-form">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">No obligation</p>
            <h2 id="selling-form" className="display-section mt-6">
              Let’s talk about <em>your home.</em>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              There’s no online calculator here, because a website can’t see your kitchen. Tell us a
              little about the place and we’ll set up a time to come by.
            </p>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm defaultCategory="selling" />
          </div>
        </div>
      </section>
    </>
  );
}
