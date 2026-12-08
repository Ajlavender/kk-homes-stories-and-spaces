import type { SyntheticEvent } from "react";

import { Reveal, TextAnchor } from "./primitives";
import { workReels } from "@/content/images";
import { site } from "@/content/site";

// Only one clip plays at a time.
function pauseOthers(e: SyntheticEvent<HTMLVideoElement>) {
  const current = e.currentTarget;
  current
    .closest("ul")
    ?.querySelectorAll("video")
    .forEach((v) => {
      if (v !== current) v.pause();
    });
}

/** The team's own clips of hands-on work at clients' homes. */
export function WorkReels({ id = "work-reels", className = "" }: { id?: string; className?: string }) {
  return (
    <div className={className}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">On the tools</p>
          <h2 id={id} className="display-section mt-6">
            Before the photographer <em>shows up.</em>
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
          <p className="text-muted-foreground">
            Clips from our own page of jobs we’ve taken on at clients’ homes. Walkways cut back, decks
            and patios washed, a workshop’s siding cleaned up. It’s not glamorous, but it’s part of the
            job.
          </p>
        </Reveal>
      </div>

      <ul
        aria-label="Videos of the team at work"
        className="no-scrollbar relative mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible"
      >
        {workReels.map((v, i) => (
          <Reveal as="li" key={v.slug} delay={i * 90} className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-auto">
            <figure>
              <div className="overflow-hidden border border-border bg-muted">
                <video
                  className="block aspect-[9/16] h-auto w-full object-cover"
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster={v.poster}
                  width={540}
                  height={960}
                  aria-label={v.title}
                  aria-describedby={`${id}-${v.slug}`}
                  onPlay={pauseOthers}
                >
                  <source src={v.src} type="video/mp4" />
                </video>
              </div>
              <figcaption className="mt-5">
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">{v.posted}</p>
                <h3 className="mt-2 font-display text-xl">{v.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">{v.caption}</p>
                <span id={`${id}-${v.slug}`} className="sr-only">
                  {v.description}
                </span>
                <a
                  href={v.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm underline decoration-accent-text underline-offset-4 hover:text-accent-text"
                >
                  Watch with sound on Facebook
                  <span className="sr-only">: {v.title} (opens in a new tab)</span>
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <div className="mt-12">
        <TextAnchor href={site.social.facebook} external>
          More of the work on Facebook
        </TextAnchor>
      </div>
    </div>
  );
}
