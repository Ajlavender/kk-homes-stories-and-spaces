import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ClosingInvite, PageHero, Photo, Reveal, TextAnchor, TextLink } from "@/components/site/primitives";
import { images } from "@/content/images";
import { site, telHref } from "@/content/site";
import { registrants, team } from "@/content/team";
import { brokerageLd, jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/our-team")({
  staticData: { sitemap: true },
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
  // A simple, original line drawing of a full rink, drawn upright. Kate guards our net at
  // the bottom; the play moves up from her to Levi to Kevin, who shoots on the other team's net.
  return (
    <svg
      viewBox="0 0 400 600"
      role="img"
      aria-labelledby="rink-title"
      className="mx-auto h-auto w-full max-w-[22rem] text-foreground"
    >
      <title id="rink-title">
        Diagram of a hockey rink. Kate is in goal for our team at the bottom. The puck moves up the ice from Kate to
        Levi, the playmaker, then to Kevin, the forward, who shoots on the opposing net at the top.
      </title>
      <g fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25">
        <rect x="50" y="20" width="300" height="560" rx="90" />
        <path d="M50 300h300" />
        <circle cx="200" cy="300" r="40" />
        <path d="M50 200h300M50 400h300" strokeDasharray="2 8" />
        {/* their net (top) */}
        <path d="M76 78h248" />
        <path d="M180 78v-18h40v18" />
        <path d="M165 78a35 35 0 0 0 70 0" />
        {/* our net (bottom) */}
        <path d="M76 522h248" />
        <path d="M180 522v18h40v-18" />
        <path d="M165 522a35 35 0 0 1 70 0" />
      </g>
      {/* The play draws itself: Kate to Levi, Levi to Kevin, then the shot. */}
      <mask id="rink-play" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="600">
        <g fill="none" stroke="white" strokeWidth="8" strokeLinecap="round">
          <path className="draw-line" pathLength={1} style={{ "--step": 0 } as CSSProperties} d="M194 494 C 175 450, 155 410, 140 368" />
          <path className="draw-line" pathLength={1} style={{ "--step": 1 } as CSSProperties} d="M142 343 C 170 300, 215 245, 247 202" />
          <path className="draw-line" pathLength={1} style={{ "--step": 2 } as CSSProperties} d="M252 177 C 245 150, 228 115, 208 84" />
        </g>
      </mask>
      <g fill="none" stroke="var(--accent-text)" strokeWidth="1.5" mask="url(#rink-play)">
        <path d="M194 494 C 175 450, 155 410, 140 368" strokeDasharray="5 6" />
        <path d="M142 343 C 170 300, 215 245, 247 202" strokeDasharray="5 6" />
        <path d="M252 177 C 245 150, 228 115, 208 84" />
      </g>
      <path
        className="draw-dot"
        style={{ "--step": 3 } as CSSProperties}
        d="M208 84l1 12M208 84l10.5 6"
        fill="none"
        stroke="var(--accent-text)"
        strokeWidth="1.5"
      />
      <g fill="currentColor">
        <circle className="draw-dot" style={{ "--step": 0 } as CSSProperties} cx="200" cy="506" r="7" />
        <circle className="draw-dot" style={{ "--step": 1 } as CSSProperties} cx="135" cy="355" r="7" />
        <circle className="draw-dot" style={{ "--step": 2 } as CSSProperties} cx="255" cy="190" r="7" />
      </g>
      <g fill="currentColor" fontFamily="Inter, sans-serif" fontSize="13" letterSpacing="1.6">
        <text x="246" y="511">KATE</text>
        <text x="116" y="360" textAnchor="end">LEVI</text>
        <text x="274" y="195">KEVIN</text>
      </g>
      <g fill="currentColor" fillOpacity="0.6" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="1.6">
        <text x="200" y="46" textAnchor="middle">THEIR NET</text>
        <text x="200" y="563" textAnchor="middle">OUR NET</text>
      </g>
    </svg>
  );
}

function OurTeam() {
  return (
    <>
      <PageHero
        eyebrow="Meet the K&K Real Estate Team"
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
