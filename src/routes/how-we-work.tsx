import { createFileRoute } from "@tanstack/react-router";

import { ClosingInvite, PageHero, Photo, Reveal, TextLink } from "@/components/site/primitives";
import { WorkReels } from "@/components/site/WorkReels";
import { images } from "@/content/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/how-we-work")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "How We Work: Getting Your Home Ready to Sell | K&K",
      description:
        "From the first honest conversation to the day it sells: how Kevin, Levi and Kate prepare, present and look after a home, and the power of a fresh welcome mat.",
    }),
  }),
  component: HowWeWork,
});

const stages = [
  {
    title: "Start with an honest conversation",
    lead: "Before anything else, we sit down and listen.",
    body: [
      "What’s going on in your life, when you’d like to move and what you’re hoping for. Then we tell you what we honestly think: what homes like yours have been selling for and what we’d do in your shoes.",
      "It isn’t always what people want to hear. We think you’d rather know.",
    ],
  },
  {
    title: "See the property’s potential",
    lead: "We walk through the way a buyer will.",
    body: [
      "Up the driveway, across the porch and through every room, looking for the small things that become hurdles: the family photos, the conversation piece on the wall, the light that’s been out since spring.",
      "Usually the two of us spot the same things at the same time.",
    ],
  },
  {
    title: "Roll up our sleeves",
    lead: "If it helps and we can do it, we do it.",
    body: [
      "Trimming the lawn, clearing the leaves, helping declutter, moving a heavy piece of furniture out to the garage, a bit of touch-up paint.",
      "What we take on depends on the home, and we’re not a contracting company. When a job needs an electrician or another qualified trade, we have good people we call.",
    ],
  },
  {
    title: "Present it properly",
    lead: "We’re in the room when the photos are taken.",
    body: [
      "Tea towels off the oven door, the red mixer off the white counter, no shoes in the hallway. The video shows your home, not us.",
      "We think about timing too. We like listing mid-week, when people are paying attention, rather than on a Friday when half the town has left for a tournament. And if the season changes while you’re listed, the photos change with it.",
    ],
  },
  {
    title: "Stay in your corner",
    lead: "Then comes the part you mostly don’t see.",
    body: [
      "Answering the phone at nine at night. Talking you through an offer that came in lower than you hoped, and why it’s usually worth replying to. Keeping you posted so you’re never wondering what’s happening.",
      "We don’t want to work for you. We want to work with you, right through to the day it’s done.",
    ],
  },
];

const matDetails = [
  ["The lawn", "Cut, and trimmed along the edges. A good lawn looks sharper with ten minutes of trimming."],
  ["The porch", "Leaves, sand and dirt blown off. It takes a minute and people notice."],
  ["The entry", "Cobwebs out of the high corners. You’ve stopped seeing them. A buyer hasn’t."],
  ["The mat", "A new one from the hardware store. Thirty or forty dollars. Crisp, clean, straight."],
] as const;

function HowWeWork() {
  return (
    <>
      <PageHero eyebrow="How we get a home ready to sell" title="More than putting a sign in the ground." image={images.kevinSold}>
        <p>
          A lot of people picture selling a home as photos, a sign and a wait. We think the work that
          happens before, during and after a listing is where the job really is.
        </p>
      </PageHero>

      {/* Five stages */}
      <section className="theme-light section-y">
        <div className="shell">
          <ol>
            {stages.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                className="grid gap-6 border-t border-border py-12 lg:grid-cols-12 lg:gap-8 lg:py-16"
              >
                <p
                  aria-hidden="true"
                  className="font-display text-[clamp(3rem,2rem+4vw,6rem)] italic leading-none text-accent-text lg:col-span-2"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="lg:col-span-5">
                  <h2 className="display-section">{s.title}</h2>
                </div>
                <div className="space-y-5 lg:col-span-5">
                  <p className="lede">{s.lead}</p>
                  {s.body.map((p) => (
                    <p key={p} className="text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-charcoal section-y" aria-labelledby="hww-work-reels">
        <WorkReels id="hww-work-reels" className="shell" />
      </section>

      {/* Signature feature */}
      <section className="theme-dark section-y">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">A K&amp;K signature</p>
              <h2 className="display-page mt-6">The Power of the Welcome Mat</h2>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9 lg:pt-6" delay={120}>
              <p className="lede text-muted-foreground">
                You walk across your own welcome mat every day until you stop seeing it. A buyer sees
                it in the first ten seconds.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <Photo image={images.shovels} className="aspect-[4/5]" imgClassName="object-[50%_30%]" sizes="(min-width: 1024px) 40vw, 100vw" />
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal as="figure">
                <blockquote className="display-sub italic">
                  “We put down a new welcome mat and they’re like, ‘Wow.’ It’s those little things. So we
                  call it the power of the welcome mat.”
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">Kevin Kingma, Sales Representative</figcaption>
              </Reveal>
              <Reveal className="mt-10 space-y-5 text-muted-foreground">
                <p>
                  When someone pulls up to a house, there has to be some kind of feeling. If the place
                  looks cared for, they walk in ready to like it. If it doesn’t, that’s the first
                  hurdle, and they haven’t reached the door.
                </p>
                <p>So before the first showing, we start at the curb and work our way in.</p>
              </Reveal>
              <dl className="mt-10 border-b border-border">
                {matDetails.map(([term, text], i) => (
                  <Reveal key={term} delay={i * 70} className="grid gap-2 border-t border-border py-5 sm:grid-cols-12 sm:gap-6">
                    <dt className="font-display text-xl italic sm:col-span-3">{term}</dt>
                    <dd className="text-muted-foreground sm:col-span-9">{text}</dd>
                  </Reveal>
                ))}
              </dl>
              <Reveal className="mt-8 space-y-5">
                <p className="text-sm text-muted-foreground">
                  A mat is a mat. No single touch guarantees a higher price or a faster sale, and we
                  won’t tell you it does. What it does is show a buyer that somebody cared about the
                  details.
                </p>
                <TextLink to="/real-talk/$slug" params={{ slug: "the-power-of-the-welcome-mat" }}>
                  Read the full story
                </TextLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ClosingInvite title="Let’s take a walk through." cta="Let’s talk about your home">
        <p>
          If you’re thinking about selling, the first step is just a conversation and a walk through
          the house. No obligation and no pressure.
        </p>
      </ClosingInvite>
    </>
  );
}
