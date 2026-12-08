import { useState } from "react";

import { TextAnchor } from "./primitives";
import { podcastEpisodes } from "@/content/images";

type Episode = (typeof podcastEpisodes)[number];

// The episode's cover is ours to show; YouTube's player is only loaded once
// the visitor presses play, from its no-cookie address.
function EpisodePlayer({ episode }: { episode: Episode }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden bg-muted">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${episode.id}?autoplay=1&rel=0`}
            title={`${episode.show}: ${episode.title}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
          >
            <img
              src={episode.poster}
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-0 left-0 flex items-center gap-4 bg-primary py-3 pl-4 pr-6 text-[0.9375rem] font-medium text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
              <svg aria-hidden="true" viewBox="0 0 12 14" className="h-3.5 w-3 fill-current">
                <path d="M0 0l12 7-12 7z" />
              </svg>
              Play episode
              <span className="sr-only">: {episode.title}</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-5">
        <p className="eyebrow">
          {episode.show} · {episode.guests}
        </p>
        <p className="mt-3 font-display text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] leading-tight">{episode.title}</p>
        <div className="mt-5">
          <TextAnchor href={episode.url} external>
            Watch on YouTube
          </TextAnchor>
        </div>
      </figcaption>
    </figure>
  );
}

/** The team's podcast appearances, side by side. */
export function PodcastEpisodes({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-14 md:grid-cols-2 md:gap-8 ${className}`}>
      {podcastEpisodes.map((episode) => (
        <EpisodePlayer key={episode.id} episode={episode} />
      ))}
    </div>
  );
}
