import { createFileRoute, Link } from "@tanstack/react-router";

import { Arrow, ClosingInvite, PageHero, Photo, Reveal, TextAnchor, TextLink } from "@/components/site/primitives";
import { StoryRow } from "@/components/site/StoryList";
import { images, videos } from "@/content/images";
import { impact, site } from "@/content/site";
import { stories } from "@/content/stories";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/our-community/")({
  head: () => ({
    meta: seo({
      title: "Our Community: More Than the Places We Sell",
      description:
        "Golf Fore Mental Health raised $85,000 for CMHA Thames Valley in 2026. Plus a $5,000 national anthem and the people around here who make it all happen.",
    }),
  }),
  component: Community,
});

function Community() {
  const journal = stories.filter((s) => s.category === "Community");

  return (
    <>
      <PageHero
        eyebrow="Our community"
        title="More than the places we sell."
        image={images.knightsGame}
      >
        <p>
          We live here. Our friends and families are here. The people who call us when it’s time to
          move are the same people we see at the rink and on the golf course.
        </p>
        <p>This page is for them, because none of what follows happened on our own.</p>
      </PageHero>

      {/* Mental health */}
      <section className="theme-light section-y">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Local mental health</p>
            <h2 className="display-section mt-6">
              Look what we accomplished <em>together.</em>
            </h2>
            <div className="mt-10 max-w-xl space-y-5">
              <p className="lede">
                For years, this community has shown up for the Canadian Mental Health Association: at
                golf tournaments, at fundraisers and anywhere else there was a good reason to get
                people in a room.
              </p>
              <p className="text-muted-foreground">
                We do our part, we make some noise about it and occasionally we embarrass ourselves
                for the cause. The giving comes from the golfers, the volunteers, the local businesses
                and everyone who buys a ticket.
              </p>
              <p className="text-muted-foreground">
                Mental health touches every family we know. Supporting the people who do that work
                locally is the least we can do.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <div className="theme-purple p-8 sm:p-12">
              <p className="eyebrow">Raised with our community</p>
              <p className="mt-6 font-display text-[clamp(2.5rem,1rem+3.2vw,4.25rem)] leading-none">
                {impact.cmhaTotal.value}
              </p>
              <p className="mt-6 text-[1.0625rem]">
                {impact.cmhaTotal.label.replace("raised with our community ", "")}.
              </p>
              <dl className="mt-10 space-y-4 border-t border-border pt-6 text-sm text-muted-foreground">
                <div>
                  <dt className="font-medium text-foreground">Benefiting</dt>
                  <dd>Local Canadian Mental Health Association (CMHA) initiatives</dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">How</dt>
                  <dd>{impact.cmhaTotal.note}</dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">Source</dt>
                  <dd>{impact.cmhaTotal.source} We’ll update this figure when a new total is confirmed.</dd>
                </div>
              </dl>
            </div>
            <div className="mt-8">
              <TextAnchor href="https://cmha.ca/" external>
                Learn about CMHA
              </TextAnchor>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2026 tournament */}
      <section className="theme-charcoal section-y" aria-labelledby="golf-2026">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">Golf Fore Mental Health, 2026</p>
              <h2 id="golf-2026" className="display-section mt-6">
                {impact.golf2026.value}, <em>one day on the course.</em>
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
              <p className="text-muted-foreground">
                This year’s tournament raised {impact.golf2026.value} for CMHA Thames Valley Addiction
                and Mental Health Services. Thank you to everyone who golfed, volunteered, sponsored
                and showed up.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal as="figure" className="lg:col-span-7">
              <div className="overflow-hidden bg-muted">
                <video
                  className="block aspect-video h-auto w-full"
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster={videos.golf2026.poster}
                  width={videos.golf2026.width}
                  height={videos.golf2026.height}
                  aria-label={videos.golf2026.title}
                  aria-describedby="golf-2026-video-desc"
                >
                  <source src={videos.golf2026.src} type="video/mp4" />
                </video>
              </div>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                A short look back at the day.{" "}
                <span id="golf-2026-video-desc" className="sr-only">
                  {videos.golf2026.description}
                </span>
                <TextAnchor href={videos.golf2026.sourceUrl} external className="ml-2">
                  Watch on Facebook
                </TextAnchor>
              </figcaption>
            </Reveal>
            <Reveal as="figure" className="lg:col-span-5" delay={120}>
              <Photo image={images.cmhaCheque} className="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {impact.golf2026.presented}. Handing over the cheque at CMHA Thames Valley.
              </figcaption>
              <blockquote className="mt-10 border-l-2 border-accent-text pl-6">
                <p className="display-sub italic">
                  “Alone we can do so little. Together we can do so much.”
                </p>
                <footer className="mt-3 text-sm text-muted-foreground">
                  From Kevin’s thank-you to everyone who took part
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Two features */}
      <section className="theme-dark section-y">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Link to="/our-community/$slug" params={{ slug: "golf-fore-mental-health" }} className="group block border-t border-border pt-8">
              <p className="eyebrow">Annual event</p>
              <h2 className="display-section mt-6 transition-colors duration-300 group-hover:text-accent-text">
                Golf Fore <em>Mental Health</em>
              </h2>
              <p className="mt-6 max-w-lg text-muted-foreground">
                A day on the course that has become a big part of how this community supports local
                mental health. Details for the next tournament will be posted here once they’re
                confirmed.
              </p>
              <span className="mt-8 inline-flex items-center gap-3 text-[0.9375rem] font-medium">
                Read about the tournament <Arrow />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/our-community/$slug" params={{ slug: "a-5000-national-anthem" }} className="group block border-t border-border pt-8">
              <p className="eyebrow">A good story</p>
              <h2 className="display-section mt-6 transition-colors duration-300 group-hover:text-accent-text">
                A {impact.anthem.value} <em>national anthem</em>
              </h2>
              <p className="mt-6 max-w-lg text-muted-foreground">
                Kevin and Levi performed “O Canada” live at an NPHL hockey game and raised{" "}
                {impact.anthem.value} for CMHA. Neither has been offered a recording contract.
              </p>
              <span className="mt-8 inline-flex items-center gap-3 text-[0.9375rem] font-medium">
                Read the story <Arrow />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Journal */}
      <section className="theme-light section-y">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Community journal</p>
            <h2 className="display-section mt-6">
              Stories from <em>around town.</em>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Event recaps, fundraising stories and the people who make them happen. More will be added
              as they come.
            </p>
            <figure className="mt-10">
              <Photo image={images.caringCupboard} className="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" />
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {impact.caringCupboard.presented}. {impact.caringCupboard.value} {impact.caringCupboard.label}.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
            <div className="border-b border-border">
              {journal.map((s) => (
                <StoryRow key={s.slug} story={s} />
              ))}
            </div>
            <div className="mt-14 border-t border-foreground pt-8">
              <h3 className="display-sub italic">Want to get involved?</h3>
              <p className="mt-4 max-w-xl text-muted-foreground">
                If you’d like to golf, volunteer, sponsor a hole or tell us about a local cause that
                could use a hand, send us a note. We don’t collect donations through this website. When
                there’s something to give to, we’ll point you to the organization directly.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
                <TextLink to="/contact">Send us a note</TextLink>
                <TextAnchor href={site.social.facebook} external>
                  Follow along on Facebook
                </TextAnchor>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingInvite />
    </>
  );
}
