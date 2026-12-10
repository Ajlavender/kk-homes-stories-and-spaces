import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/ContactForm";
import { Arrow, PageHero, Reveal } from "@/components/site/primitives";
import { Reviews, reviewsQuery } from "@/components/site/Reviews";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/buying")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Buying a Home in Mount Brydges, Strathroy & London | K&K",
      description:
        "Buying in Mount Brydges, Strathroy, London or Middlesex County? Local knowledge, honest opinions and hands-on experience, from first showing to keys.",
    }),
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery),
  component: Buying,
});

const steps = [
  ["Start with what matters", "Before we look at a single house, we talk. What you need, what you’d like, what you can live without and what you’re comfortable spending. Your lender or mortgage broker sets the numbers; we help you make the most of them."],
  ["Know the area", "We live and work here. Which streets have sidewalks all the way to the school, where the golf course is, how far the grocery store really is. If privacy is what you’re after, we know where to find that too."],
  ["See it properly", "A house in January feels different than the same house in July. We’ll help you picture the trees, the yard and the neighbourhood in the seasons you’re not seeing."],
  ["Hear what we honestly think", "Kevin spent sixteen years in construction and Levi has owned property since he was nineteen. We’ll point out what we notice, good and bad. For anything structural or technical, we’ll always recommend a qualified home inspector."],
  ["Make a sensible offer", "An offer is numbers on paper. We’ll show you what similar homes have sold for, talk through your options and help you put forward something you’re comfortable with."],
  ["Negotiate and see it through", "We keep the conversation going, keep you informed and stay with you through conditions, paperwork and closing day."],
] as const;

const starts = [
  ["First-time buyers", "It’s a lot the first time. We’ll explain each step in plain language and never make you feel like you should already know."],
  ["Been here before", "You know the process. We’ll get straight to the point and bring local knowledge and a second set of eyes."],
  ["Just exploring", "Not sure you’re ready? That’s fine. Ask us anything. There’s no clock running."],
] as const;

function Buying() {
  return (
    <>
      <PageHero eyebrow="Buying a home in Middlesex County" title="Finding somewhere that feels like home.">
        <p>
          Buying a home is exciting and a bit nerve-racking, usually both at once. Our job is to make
          sure you feel heard and know exactly where you stand at every step.
        </p>
      </PageHero>

      <section className="theme-light section-y">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">How it goes</p>
            <h2 className="display-section mt-6">
              One step <em>at a time.</em>
            </h2>
            <p className="mt-6 text-muted-foreground">
              We’re real estate people. For mortgage, legal and inspection questions we’ll point you to
              the right professionals rather than guess.
            </p>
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

      <section className="theme-dark section-y">
        <div className="shell">
          <Reveal>
            <h2 className="eyebrow">Wherever you’re starting from</h2>
          </Reveal>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {starts.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 90} className="border-t border-border pt-6">
                <h3 className="display-sub italic">{title}</h3>
                <p className="mt-4 text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-14">
            <Link to="/properties" className="group inline-flex items-center gap-3 border-b border-current pb-1 text-[0.9375rem] font-medium">
              See available properties <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <Reviews id="buying-reviews" className="theme-purple" compact />

      <section className="theme-light section-y" aria-labelledby="buying-form">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Start the conversation</p>
            <h2 id="buying-form" className="display-section mt-6">
              Tell us what you’re <em>looking for.</em>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              A few lines is plenty: where, roughly when and anything that’s a must. We don’t need your
              budget or any financial details here.
            </p>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm defaultCategory="buying" />
          </div>
        </div>
      </section>
    </>
  );
}
