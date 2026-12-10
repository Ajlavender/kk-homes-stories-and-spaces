import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ActionAnchor,
  ActionLink,
  Arrow,
  ClosingInvite,
  CountUp,
  Photo,
  Reveal,
  SectionHeader,
  DoorReveal,
  TextAnchor,
  TextLink,
} from "@/components/site/primitives";
import { FacebookFeed } from "@/components/site/FacebookFeed";
import { Golf2026 } from "@/components/site/Golf2026";
import { PodcastEpisodes } from "@/components/site/PodcastEpisodes";
import { Reviews, reviewsQuery } from "@/components/site/Reviews";
import { WorkReels } from "@/components/site/WorkReels";
import { StoryRow } from "@/components/site/StoryList";
import { images } from "@/content/images";
import { impact, site } from "@/content/site";
import { stories, storyPath } from "@/content/stories";
import { team } from "@/content/team";
import { AreaLinks } from "@/components/site/AreaLinks";
import { jsonLd, seo, teamLd } from "@/lib/seo";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "K&K Real Estate Team | Mount Brydges, Strathroy & London, Ontario",
      description:
        "Kevin Kingma, Levi Kap and Kate: a hands-on real estate team with Platinum Key Realty Inc., Brokerage in Mount Brydges, Strathroy, London and Middlesex County.",
    }),
    scripts: [
      jsonLd({ "@context": "https://schema.org", ...teamLd }),
      jsonLd({ "@context": "https://schema.org", "@type": "WebSite", name: site.name, inLanguage: "en-CA" }),
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery),
  component: Home,
});

const workLines = [
  "Cutting the grass.",
  "Moving the furniture.",
  "Touching up the paint.",
  "Sweeping off the front porch.",
];

// Approved figures only; each comes from src/content/site.ts.
const communityFigures = [
  {
    value: impact.cmhaTotal.value,
    label: "Raised with our community for local Canadian Mental Health Association initiatives.",
  },
  {
    value: impact.golf2026.value,
    label: "Raised at the 2026 Golf Fore Mental Health tournament for CMHA Thames Valley.",
  },
  {
    value: impact.anthem.value,
    label: "Raised for CMHA by singing the national anthem live at an NPHL hockey game.",
  },
  { value: impact.caringCupboard.value, label: "For the Caring Cupboard, November 2026." },
];

const pathways = [
  {
    to: "/buying",
    title: "Buying a home",
    text: "Local knowledge, honest opinions on what we’re looking at and someone in your corner from the first showing to the keys.",
  },
  {
    to: "/selling",
    title: "Selling your home",
    text: "A straight conversation about price, real work on presentation and steady communication until it’s done.",
  },
  {
    to: "/properties",
    title: "Exploring available properties",
    text: "See what Kevin and Levi currently have listed, or tell us what you’re looking for and we’ll keep an eye out.",
  },
] as const;

function Home() {
  const realTalk = stories.filter((s) => s.home === "real-talk");
  const featured = realTalk.find((s) => s.featured) ?? realTalk[0];
  const communityStories = stories.filter((s) => s.home === "community");
  const secondary = realTalk.filter((s) => s !== featured).slice(0, 3);

  return (
    <>
      {/* 01 — Opening, which opens like a door to uncover 02 — Introduction */}
      <DoorReveal
        underClassName="theme-light"
        top={
          <section className="theme-dark relative overflow-hidden lg:min-h-[100svh]">
            <div className="relative overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%]">
              <Photo
                image={images.shovels}
                priority
                className="hero-drift aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full"
                imgClassName="object-[50%_30%]"
                sizes="(min-width: 1024px) 56vw, 100vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-obsidian/80 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-obsidian to-transparent lg:hidden"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-obsidian to-transparent lg:block"
              />
            </div>

            <div className="shell relative -mt-24 pb-16 sm:-mt-32 lg:mt-0 lg:flex lg:min-h-[100svh] lg:items-end lg:pb-[clamp(2.5rem,7svh,6rem)] lg:pt-[clamp(6rem,14svh,10rem)]">
              <div className="lg:w-[58%]">
                <h1>
                  <span className="eyebrow hero-rise block">
                    Real estate team in {site.serviceArea.slice(0, 2).join(", ")} &amp; {site.serviceArea[2]}
                  </span>
                  <span className="display-hero hero-rise mt-6 block" style={{ animationDelay: "80ms" }}>
                    Real estate isn’t a fashion show for us.
                  </span>
                </h1>
                <p
                  className="lede hero-rise mt-8 max-w-xl text-muted-foreground"
                  style={{ animationDelay: "180ms" }}
                >
                  We’re Kevin, Levi and Kate. A local team that believes in honest conversations,
                  putting in the work and looking after the people who put their trust in us.
                </p>
                <div
                  className="hero-rise mt-10 flex flex-wrap gap-4"
                  style={{ animationDelay: "260ms" }}
                >
                  <ActionLink to="/our-team">Get to know us</ActionLink>
                  <ActionLink to="/how-we-work" variant="outline">
                    How we work
                  </ActionLink>
                </div>
              </div>
            </div>
          </section>
        }
        under={
          <section className="theme-light section-y">
            <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-6 lg:col-start-1">
                <h2 className="display-section">
                  Good people.
                  <br />
                  <em>Hard work.</em>
                </h2>
                <div className="lede mt-10 max-w-xl space-y-6">
                  <p>
                    You might know us from a sold sign down the road, a friend who’s worked with us,
                    or something we’ve been involved with around town.
                  </p>
                  <p>However you found us, we’re glad you’re here.</p>
                </div>
                <div className="mt-6 max-w-xl space-y-6 text-muted-foreground">
                  <p>
                    We’re a real estate team that believes the way you do business matters just as
                    much as the business you do.
                  </p>
                  <p>
                    For us, that means being honest, showing up when it matters and never being
                    afraid to get our hands dirty.
                  </p>
                </div>
              </Reveal>
              <Reveal className="lg:col-span-5 lg:col-start-8 lg:mt-24" delay={120}>
                <Photo
                  image={images.jerseys}
                  className="aspect-[4/5]"
                  imgClassName="object-top"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <p className="mt-4 text-sm text-muted-foreground">
                  Kevin and Levi at the Platinum Key Realty office.
                </p>
              </Reveal>
            </div>
          </section>
        }
      />

      {/* 03 — The people */}
      <section className="theme-light pb-[clamp(4.5rem,3rem+7vw,9.5rem)]">
        <div className="shell">
          <SectionHeader
            className="border-t border-border pt-12 lg:pt-16"
            eyebrow={<>The people behind K&amp;K</>}
            title={
              <>
                It’s about the we. <em>Not the me.</em>
              </>
            }
          />

          <ul className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6 lg:mt-20 lg:gap-8">
            {team.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={i * 110} className="h-full">
                <Link
                  to="/our-team"
                  hash={m.slug}
                  className="group flex h-full flex-col border border-border border-t-2 border-t-accent-text bg-card text-card-foreground shadow-card transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="photo-frame aspect-[4/5] overflow-hidden bg-muted">
                    {m.image ? (
                      <img
                        src={m.image.src}
                        alt={m.image.alt}
                        width={m.image.width}
                        height={m.image.height}
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className={`h-full w-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none ${m.cardFrame ?? "object-top"}`}
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-7 lg:p-9">
                    <p className="eyebrow">{m.position}</p>
                    <h3 className="display-sub mt-4">{m.fullName}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                    <p className="mt-6 border-t border-border pt-6 text-muted-foreground">
                      {m.intro}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-3 pt-8 text-[0.9375rem] font-medium">
                      Meet {m.name} <Arrow />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-14 lg:mt-20">
            <TextLink to="/our-team">Meet the team</TextLink>
          </Reveal>
        </div>
      </section>

      {/* 04 — The work behind the sold sign */}
      <section className="theme-dark section-y">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">How we work</p>
            <h2 className="display-section mt-6">
              There’s a lot of work behind that <em>sold sign.</em>
            </h2>
            <div className="mt-10 max-w-lg space-y-6 text-muted-foreground">
              <p>
                Sometimes it’s cutting the grass. Sometimes it’s moving furniture, touching up paint
                or making sure the front porch looks its best before the photographer arrives.
              </p>
              <p>Whatever makes sense for the property, we’re not afraid to get involved.</p>
              <p className="text-foreground">
                Because putting a sign in the ground is only part of the job.
              </p>
            </div>
            <div className="mt-10">
              <TextLink to="/how-we-work">See how we work</TextLink>
            </div>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <ol className="border-b border-border">
              {workLines.map((line, i) => (
                <Reveal
                  as="li"
                  key={line}
                  delay={i * 90}
                  className="flex items-baseline gap-6 border-t border-border py-6"
                >
                  <span className="w-8 shrink-0 text-xs tracking-[0.16em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.4rem,1.1rem+1.3vw,2.1rem)] italic leading-snug">
                    {line}
                  </span>
                </Reveal>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted-foreground">
              What we take on depends on the home. When a job needs a qualified trade, we’ll help
              line one up.
            </p>
          </div>
        </div>
        <Reveal as="figure" className="shell mt-16 lg:mt-24">
          <Photo
            image={images.kevinSold}
            className="aspect-[4/3] sm:aspect-[16/9]"
            sizes="(min-width: 1536px) 1400px, 100vw"
          />
          <figcaption className="mt-4 text-sm text-muted-foreground">
            Kevin, tool belt on. A saw in one hand and a sold sign in the other.
          </figcaption>
        </Reveal>
      </section>

      {/* The work, on camera */}
      <section className="theme-charcoal section-y" aria-labelledby="home-work-reels">
        <WorkReels id="home-work-reels" className="shell" />
      </section>

      {/* In their words — Google reviews, exactly as written */}
      <Reviews
        id="home-reviews"
        title={
          <>
            The best part of this business is <em>the people.</em>
          </>
        }
        intro={
          <>
            <p className="lede">
              A lot of our work comes from referrals: someone we helped telling someone they know.
            </p>
            <p className="text-muted-foreground">
              We’d rather you hear it from them than from us. Our reviews are on Google, exactly as
              people wrote them.
            </p>
          </>
        }
      />

      {/* 05 — Philosophy */}
      <section className="theme-purple section-y">
        <Reveal as="figure" className="shell">
          <blockquote className="max-w-6xl font-display text-[clamp(2.1rem,1.2rem+4.4vw,5.25rem)] italic leading-[1.08]">
            “I don’t want to work for you. I want to work{" "}
            <span className="text-accent-text">with</span> you.”
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-5 text-[0.9375rem] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-12 bg-current" />
            Kevin Kingma, Sales Representative
          </figcaption>
        </Reveal>
      </section>

      {/* 06 — Community */}
      <section className="theme-light section-y" aria-labelledby="home-community">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow">Our community</p>
              <h2 id="home-community" className="display-section mt-6">
                This is home for us, <em>too.</em>
              </h2>
              <div className="mt-10 max-w-xl space-y-6">
                <p className="lede">
                  The communities we work in are the same communities we live in, spend time in and
                  care about. We’re grateful for the people who have supported us over the years,
                  and giving back has become an important part of what we do.
                </p>
                <p className="text-muted-foreground">
                  None of it happens on our own. The golfers, the volunteers, the local businesses
                  and everyone who buys a ticket are the ones who make these numbers what they are.
                </p>
              </div>
              <div className="mt-10">
                <TextLink to="/our-community">Explore our community</TextLink>
              </div>
            </Reveal>
            <Reveal as="figure" className="lg:col-span-5 lg:col-start-8" delay={120}>
              <Photo
                image={images.knightsGame}
                className="aspect-square"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <figcaption className="mt-4 text-sm text-muted-foreground">
                Rinkside at a London Knights game.
              </figcaption>
            </Reveal>
          </div>

          <dl className="mt-16 grid gap-x-8 border-t border-foreground sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {communityFigures.map((f, i) => (
              <Reveal
                key={f.label}
                delay={i * 80}
                className="border-b border-border py-8 lg:border-b-0"
              >
                <dt className="font-display text-[clamp(2.25rem,1.5rem+1.4vw,3rem)] leading-none">
                  <CountUp value={f.value} />
                </dt>
                <dd className="mt-4 text-[0.9375rem] text-muted-foreground">{f.label}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">
            {impact.cmhaTotal.value}:{" "}
            {impact.cmhaTotal.source.charAt(0).toLowerCase() + impact.cmhaTotal.source.slice(1)}
          </p>
        </div>
      </section>

      <Golf2026 id="home-golf-2026" />

      <section className="theme-light section-y" aria-labelledby="home-community-stories">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal as="figure" className="lg:col-span-5">
            <Photo
              image={images.caringCupboard}
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <figcaption className="mt-4 text-sm text-muted-foreground">
              {impact.caringCupboard.presented}. {impact.caringCupboard.value}{" "}
              {impact.caringCupboard.label}.
            </figcaption>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="eyebrow">Around town</p>
            <h2 id="home-community-stories" className="display-section mt-6">
              Showing up, <em>close to home.</em>
            </h2>
            <div className="mt-10 border-b border-border">
              {communityStories.map((s) => (
                <StoryRow key={s.slug} story={s} />
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
              <TextLink to="/our-community">More from our community</TextLink>
              <TextAnchor href={site.social.facebook} external>
                Follow along on Facebook
              </TextAnchor>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07 — Real estate */}
      <section className="theme-charcoal section-y">
        <div className="shell">
          <SectionHeader
            eyebrow="Real estate"
            title={
              <>
                When it’s time to <em>make a move.</em>
              </>
            }
          >
            <p className="text-muted-foreground">
              No pressure and no pitch. When you’re ready, here’s where to start.
            </p>
          </SectionHeader>
          <ul className="mt-14 border-b border-border lg:mt-20">
            {pathways.map((p, i) => (
              <Reveal as="li" key={p.to} delay={i * 90}>
                <Link
                  to={p.to}
                  className="group grid gap-4 border-t border-border py-8 transition-colors duration-300 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
                >
                  <span className="text-xs tracking-[0.16em] text-muted-foreground md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-tight transition-colors duration-300 group-hover:text-accent-text md:col-span-5">
                    {p.title}
                  </span>
                  <span className="text-muted-foreground md:col-span-5">{p.text}</span>
                  <span className="hidden justify-end md:col-span-1 md:flex">
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 lg:mt-24">
            <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-7">
                <p className="eyebrow">Where we work</p>
                <h3 className="display-sub mt-5">
                  {site.serviceArea.slice(0, 3).join(", ")} <em>and the county in between.</em>
                </h3>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <TextLink to="/service-areas">All service areas</TextLink>
              </div>
            </Reveal>
            <div className="mt-10">
              <AreaLinks />
            </div>
          </div>
        </div>
      </section>

      {/* 09 — Real Talk */}
      {featured ? (
        <section className="theme-light section-y">
          <div className="shell">
            <div className="lg:grid lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-5">
                <p className="eyebrow">Real Talk</p>
                <h2 className="display-section mt-6">
                  A little <em>real talk.</em>
                </h2>
                <Link {...storyPath(featured)} className="group mt-12 block">
                  <p className="text-sm text-muted-foreground">Featured · {featured.category}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] italic leading-tight transition-colors duration-300 group-hover:text-accent-text">
                    {featured.title}
                  </h3>
                  <p className="mt-4 max-w-md text-muted-foreground">{featured.dek}</p>
                  <span className="mt-6 inline-flex items-center gap-3 text-[0.9375rem] font-medium">
                    Read the story <Arrow />
                  </span>
                </Link>
              </Reveal>
              <Reveal className="mt-14 lg:col-span-7 lg:mt-0" delay={120}>
                <div className="border-b border-border">
                  {secondary.map((s) => (
                    <StoryRow key={s.slug} story={s} />
                  ))}
                </div>
                <div className="mt-10">
                  <TextLink to="/real-talk">Read more real talk</TextLink>
                </div>
              </Reveal>
            </div>
            <div className="mt-16 border-t border-border pt-12 lg:mt-24 lg:pt-16">
              <Reveal>
                <p className="eyebrow">Watch and listen</p>
                <h3 className="display-sub mt-5 max-w-2xl">
                  Or hear it straight from us, <em>on the Realtor’s Corner podcast.</em>
                </h3>
              </Reveal>
              <Reveal className="mt-10 lg:mt-12" delay={120}>
                <PodcastEpisodes />
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* 10 — Social */}
      <section className="theme-charcoal section-y">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="order-last lg:order-none lg:col-span-6">
            <FacebookFeed />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={160}>
            <p className="eyebrow">Everyday life</p>
            <h2 className="display-section mt-6">
              Come along <em>for the ride.</em>
            </h2>
            <div className="mt-8 space-y-5 text-muted-foreground">
              <p>
                Most days, you’ll find us somewhere between a showing, a community event, a lawn
                that needs cutting and whatever else the day throws at us.
              </p>
              <p>
                If you want to see what we’re up to, you’ll usually find us on Facebook
                {site.social.instagram ? " and Instagram" : ""}.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <ActionAnchor href={site.social.facebook} external>
                Follow on Facebook
              </ActionAnchor>
              {site.social.instagram ? (
                <ActionAnchor href={site.social.instagram} external variant="outline">
                  Follow on Instagram
                </ActionAnchor>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11 — Closing */}
      <ClosingInvite />
    </>
  );
}
