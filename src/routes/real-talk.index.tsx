import { createFileRoute, Link } from "@tanstack/react-router";

import { PodcastEpisodes } from "@/components/site/PodcastEpisodes";
import { Arrow, ClosingInvite, PageHero, Reveal, SectionHeader } from "@/components/site/primitives";
import { StoryRow } from "@/components/site/StoryList";
import { formatDate, stories, storyPath } from "@/content/stories";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/real-talk/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Real Talk: Stories and Straight Answers",
      description:
        "Straight talk from Kevin and Levi on welcome mats, honest pricing, the work behind a sold sign and why they call themselves entrepreneurs, not influencers.",
    }),
  }),
  component: RealTalk,
});

function RealTalk() {
  const featured = stories.find((s) => s.home === "real-talk" && s.featured) ?? stories[0];
  const rest = stories.filter((s) => s !== featured);
  const categories = Array.from(new Set(stories.map((s) => s.category)));

  return (
    <>
      <PageHero eyebrow="Real Talk: real estate stories and straight answers" title="A little real talk.">
        <p>
          How we think about this business, in our own words. No market jargon and nothing written to
          please a search engine.
        </p>
      </PageHero>

      <section className="theme-light section-y">
        <div className="shell">
          {featured ? (
            <Reveal>
              <Link {...storyPath(featured)} className="group grid gap-8 border-t border-foreground pt-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-3">
                  <p className="eyebrow">Featured</p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {featured.category}
                    <br />
                    <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                    <br />
                    {featured.readMinutes} min read
                  </p>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="display-page transition-colors duration-300 group-hover:text-accent-text">
                    {featured.title}
                  </h2>
                  <p className="lede mt-8 max-w-2xl text-muted-foreground">{featured.dek}</p>
                  <span className="mt-8 inline-flex items-center gap-3 border-b border-current pb-1 text-[0.9375rem] font-medium">
                    Read the story <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}

          <div className="mt-20 lg:mt-28">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="display-sub italic">All stories</h2>
              <p className="text-sm text-muted-foreground">{categories.join(" · ")}</p>
            </div>
            <div className="mt-8 border-b border-border">
              {rest.map((s) => (
                <Reveal key={s.slug}>
                  <StoryRow story={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="theme-charcoal section-y" aria-labelledby="real-talk-podcast">
        <div className="shell">
          <SectionHeader
            id="real-talk-podcast"
            eyebrow="Watch and listen"
            title={
              <>
                The full conversation, <em>unedited.</em>
              </>
            }
          >
            <p className="text-muted-foreground">
              Most of these stories started on the Realtor’s Corner podcast, where Kevin and Levi sat
              down to talk about how they met, how they work and why they do it this way.
            </p>
          </SectionHeader>
          <Reveal className="mt-14 lg:mt-16">
            <PodcastEpisodes />
          </Reveal>
        </div>
      </section>

      <ClosingInvite />
    </>
  );
}
