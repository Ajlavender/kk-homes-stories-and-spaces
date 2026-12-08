import { createFileRoute } from "@tanstack/react-router";

import { ClosingInvite, PageHero, Photo, Reveal, TextAnchor, TextLink } from "@/components/site/primitives";
import { images } from "@/content/images";
import { site, telHref } from "@/content/site";
import { registrants, team } from "@/content/team";
import { brokerageLd, jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: seo({
      title: "Our Team: Kevin Kingma, Levi Kap & Kate",
      description:
        "Three people, one team. Meet Kevin Kingma and Levi Kap, Sales Representatives with Platinum Key Realty Inc., Brokerage, and Kate, who keeps it all together.",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": registrants.map((m) => ({
          "@type": "Person",
          name: m.fullName,
          jobTitle: m.role,
          telephone: m.phone,
          url: m.profileUrl,
          worksFor: brokerageLd,
          memberOf: { "@type": "Organization", name: site.name },
        })),
      }),
    ],
  }),
  component: OurTeam,
});

const values = [
  ["We put in the work.", "If something will help and we can do it, we do it."],
  ["We’ll tell you what we think.", "Kindly, and with the reasons behind it."],
  ["The little things matter.", "Welcome mats, light bulbs and returned phone calls."],
  ["Nobody wins alone.", "Every sold sign has more than one person behind it."],
] as const;

function Rink() {
  // A simple, original line drawing: one end of a rink with three positions marked.
  return (
    <svg viewBox="0 0 600 380" role="img" aria-labelledby="rink-title" className="h-auto w-full text-foreground">
      <title id="rink-title">
        Diagram of one end of a hockey rink showing the goal scorer, the playmaker and the goaltender working together.
      </title>
      <g fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25">
        <path d="M20 360V110a90 90 0 0 1 90-90h380a90 90 0 0 1 90 90v250" />
        <path d="M20 96h560" />
        <path d="M262 96v-22h76v22" />
        <path d="M250 96a50 50 0 0 0 100 0" />
        <circle cx="150" cy="210" r="46" />
        <circle cx="450" cy="210" r="46" />
        <path d="M20 330h560" strokeDasharray="2 8" />
      </g>
      <g fill="none" stroke="var(--accent-text)" strokeWidth="1.5">
        <path d="M168 268 C 230 250, 300 230, 366 196" strokeDasharray="5 6" />
        <path d="M384 180 C 372 150, 340 124, 312 106" />
        <path d="M312 106l12 2M312 106l4 11" />
      </g>
      <g fill="currentColor">
        <circle cx="300" cy="112" r="7" />
        <circle cx="160" cy="270" r="7" />
        <circle cx="380" cy="188" r="7" />
      </g>
      <g fill="currentColor" fontFamily="Inter, sans-serif" fontSize="13" letterSpacing="1.6">
        <text x="300" y="146" textAnchor="middle">KATE</text>
        <text x="160" y="300" textAnchor="middle">LEVI</text>
        <text x="408" y="222" textAnchor="middle">KEVIN</text>
      </g>
    </svg>
  );
}

function OurTeam() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="Three people. One team."
        image={images.teamOffice}
        imagePosition="object-[50%_20%]"
      >
        <p>
          Kevin and Levi are the faces you’ll see on the signs. Kate is the reason the wheels stay on.
          None of it works without all three.
        </p>
      </PageHero>

      {/* How it started */}
      <section className="theme-light section-y">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">How it started</p>
            <h2 className="display-section mt-6">
              No business plan. <em>Just a lot of “yep, done.”</em>
            </h2>
          </Reveal>
          <Reveal className="space-y-6 lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="lede">
              Levi was a few months into real estate and still finding his footing. Kevin was busy
              enough to need a hand and, by his own admission, not great at working with others.
            </p>
            <p className="text-muted-foreground">
              Someone at the office suggested they talk. Levi liked hockey, which helped. It started
              with small jobs: cover an open house, put up a coming-soon sign, run a key over to a
              seller. Every time Kevin asked, the answer came back the same.
            </p>
            <p className="text-muted-foreground">
              There are twenty years between them. Kevin is always in a hurry. Levi backs into every
              parking spot. Somewhere in the first year they noticed that what one of them found hard,
              the other found easy.
            </p>
            <figure className="border-l-2 border-accent-text pl-6">
              <blockquote className="display-sub italic">
                “A lot of my weaknesses are his strengths, and vice versa.”
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">Kevin Kingma</figcaption>
            </figure>
            <p className="text-muted-foreground">
              Add Kate, who keeps the whole operation organized, and you have the team as it stands
              today.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Profiles */}
      {team.map((m, i) => (
        <section
          key={m.slug}
          id={m.slug}
          aria-labelledby={`${m.slug}-name`}
          className={i % 2 === 0 ? "theme-dark section-y" : "theme-charcoal section-y"}
        >
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className={i % 2 === 0 ? "lg:col-span-5" : "lg:order-2 lg:col-span-5 lg:col-start-8"}>
              {m.image ? (
                <Photo image={m.image} className="aspect-[4/5]" imgClassName="object-top" sizes="(min-width: 1024px) 40vw, 100vw" />
              ) : (
                <div className="theme-purple flex aspect-[4/5] flex-col justify-between p-8 sm:p-12">
                  <p className="eyebrow">{m.position}</p>
                  <p className="font-display text-[clamp(2rem,1.3rem+3vw,3.5rem)] italic leading-[1.1]">
                    “{m.panelLine}”
                  </p>
                </div>
              )}
            </Reveal>
            <Reveal
              className={i % 2 === 0 ? "lg:col-span-6 lg:col-start-7" : "lg:order-1 lg:col-span-6"}
              delay={120}
            >
              <p className="eyebrow">{m.position}</p>
              <h2 id={`${m.slug}-name`} className="display-section mt-6">
                {m.fullName}
              </h2>
              <p className="mt-3 text-muted-foreground">
                {m.role}
                {m.registrant ? `, ${site.brokerage}` : ""}
              </p>
              <div className="mt-10 space-y-5">
                {m.bio.map((p, j) => (
                  <p key={j} className={j === 0 ? "lede" : "text-muted-foreground"}>
                    {p}
                  </p>
                ))}
              </div>
              <ul className="mt-10 grid gap-x-8 border-b border-border sm:grid-cols-2">
                {m.strengths.map((s) => (
                  <li key={s} className="border-t border-border py-3 text-[0.9375rem]">
                    {s}
                  </li>
                ))}
              </ul>
              {m.phone || m.email || m.profileUrl ? (
                <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-[0.9375rem]">
                  {m.phone ? (
                    <li>
                      <a href={telHref(m.phone)} className="underline underline-offset-4 hover:text-accent-text">
                        {m.phone}
                      </a>
                    </li>
                  ) : null}
                  {m.email ? (
                    <li>
                      <a href={`mailto:${m.email}`} className="break-all underline underline-offset-4 hover:text-accent-text">
                        {m.email}
                      </a>
                    </li>
                  ) : null}
                  {m.profileUrl ? (
                    <li>
                      <TextAnchor href={m.profileUrl} external>
                        Brokerage profile
                      </TextAnchor>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <p className="mt-8 text-[0.9375rem] text-muted-foreground">
                  You can reach Kate through the team.{" "}
                  <TextLink to="/contact" className="ml-2">
                    Get in touch
                  </TextLink>
                </p>
              )}
            </Reveal>
          </div>
        </section>
      ))}

      {/* Nobody wins alone */}
      <section className="theme-light section-y">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">How we see it</p>
            <h2 className="display-section mt-6">
              Nobody wins <em>alone.</em>
            </h2>
            <p className="lede mt-8 max-w-xl">
              Kevin likes to explain the team in hockey terms. It’s the simplest way we know to say
              that a sold sign is never one person’s work.
            </p>
            <dl className="mt-10 border-b border-border">
              {team.map((m) => (
                <div key={m.slug} className="grid gap-2 border-t border-border py-5 sm:grid-cols-12 sm:gap-6">
                  <dt className="font-display text-xl italic sm:col-span-5">
                    {m.position}
                    <span className="block font-sans text-sm not-italic text-muted-foreground">{m.name}</span>
                  </dt>
                  <dd className="text-muted-foreground sm:col-span-7">{m.positionLine}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-muted-foreground">
              Three different jobs. Take any one away and the other two don’t win much.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <Rink />
          </Reveal>
        </div>
      </section>

      {/* Shared values */}
      <section className="theme-light pb-[clamp(4.5rem,3rem+7vw,9.5rem)]">
        <div className="shell">
          <div className="border-t border-foreground pt-10 lg:grid lg:grid-cols-12 lg:gap-8">
            <p className="eyebrow lg:col-span-3 lg:pt-2">What we share</p>
            <ul className="mt-8 grid gap-x-8 lg:col-span-9 lg:mt-0 sm:grid-cols-2">
              {values.map(([title, text], i) => (
                <Reveal as="li" key={title} delay={i * 80} className="border-b border-border py-6">
                  <p className="display-sub italic">{title}</p>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClosingInvite title="Come say hello.">
        <p>
          Whether you’re thinking about a move or just want to put faces to names, we’re easy to reach
          and happy to chat.
        </p>
      </ClosingInvite>
    </>
  );
}
