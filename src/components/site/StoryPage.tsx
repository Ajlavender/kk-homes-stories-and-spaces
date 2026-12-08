import { Link } from "@tanstack/react-router";

import { Breadcrumbs, ClosingInvite, TextLink } from "./primitives";
import { StoryRow } from "./StoryList";
import { site } from "@/content/site";
import { formatDate, stories, type Story } from "@/content/stories";

export function storyHead(story: Story | undefined) {
  return story
    ? {
        title: story.title,
        description: story.dek,
        ld: {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: story.title,
          description: story.dek,
          datePublished: story.publishedAt,
          articleSection: story.category,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
        },
      }
    : null;
}

export function StoryPage({ story }: { story: Story }) {
  const isCommunity = story.home === "community";
  const related = stories.filter((s) => s.slug !== story.slug && s.home === story.home).slice(0, 2);
  const more = related.length ? related : stories.filter((s) => s.slug !== story.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="theme-dark">
          <div className="shell pt-36 pb-16 md:pt-44 md:pb-24">
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                isCommunity ? { label: "Our Community", to: "/our-community" } : { label: "Real Talk", to: "/real-talk" },
                { label: story.title },
              ]}
            />
            <p className="eyebrow hero-rise mt-12">{story.category}</p>
            <h1 className="display-page hero-rise mt-6 max-w-5xl" style={{ animationDelay: "80ms" }}>
              {story.title}
            </h1>
            <p className="lede hero-rise mt-8 max-w-2xl text-muted-foreground" style={{ animationDelay: "160ms" }}>
              {story.dek}
            </p>
            <p className="mt-10 text-sm text-muted-foreground">
              {story.author} · <time dateTime={story.publishedAt}>{formatDate(story.publishedAt)}</time> ·{" "}
              {story.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="theme-light section-y">
          <div className="shell">
            <div className="mx-auto max-w-[44rem]">
              {story.body.map((b, i) => {
                if (b.t === "h")
                  return (
                    <h2 key={i} className="display-sub mt-14 mb-5">
                      {b.text}
                    </h2>
                  );
                if (b.t === "q")
                  return (
                    <figure key={i} className="my-12 border-l-2 border-accent-text pl-6 sm:pl-8">
                      <blockquote className="font-display text-[clamp(1.4rem,1.2rem+0.9vw,1.9rem)] italic leading-snug">
                        “{b.text}”
                      </blockquote>
                      <figcaption className="mt-4 text-sm text-muted-foreground">{b.by}</figcaption>
                    </figure>
                  );
                if (b.t === "list")
                  return (
                    <ul key={i} className="my-6 list-disc space-y-2 pl-6">
                      {b.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                return (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "lede mb-6 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.85]"
                        : "mb-6 text-[1.125rem] leading-[1.75]"
                    }
                  >
                    {b.text}
                  </p>
                );
              })}

              <footer className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">
                <p>
                  Written by {site.name} from our conversation on the{" "}
                  <a href={site.social.podcast} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
                    Realtor’s Corner podcast<span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  and the published K&amp;K feature. Quoted lines are Kevin’s and Levi’s own words.
                </p>
                <p className="mt-3">
                  This is general information, not legal, financial or mortgage advice. Every home and
                  every market is different.
                </p>
                <div className="mt-8">
                  {isCommunity ? (
                    <TextLink to="/our-community">Back to Our Community</TextLink>
                  ) : (
                    <TextLink to="/real-talk">Back to Real Talk</TextLink>
                  )}
                </div>
              </footer>
            </div>
          </div>
        </div>
      </article>

      {more.length ? (
        <aside aria-labelledby="related-heading" className="theme-light pb-[clamp(4.5rem,3rem+7vw,9.5rem)]">
          <div className="shell">
            <h2 id="related-heading" className="eyebrow border-t border-foreground pt-8">
              Keep reading
            </h2>
            <div className="mt-6 border-b border-border">
              {more.map((s) => (
                <StoryRow key={s.slug} story={s} />
              ))}
            </div>
          </div>
        </aside>
      ) : null}

      <ClosingInvite />
    </>
  );
}

export function StoryNotFound({ home }: { home: Story["home"] }) {
  return (
    <section className="theme-dark flex min-h-[80svh] items-end">
      <div className="shell pt-40 pb-20">
        <p className="eyebrow">Story not found</p>
        <h1 className="display-page mt-6">We can’t find that one.</h1>
        <p className="lede mt-6 max-w-xl text-muted-foreground">It may have been moved or renamed.</p>
        <div className="mt-10">
          {home === "community" ? (
            <Link to="/our-community" className="underline underline-offset-4">
              Back to Our Community
            </Link>
          ) : (
            <Link to="/real-talk" className="underline underline-offset-4">
              Back to Real Talk
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
