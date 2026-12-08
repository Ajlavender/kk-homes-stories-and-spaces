import { Reveal, TextAnchor } from "./primitives";
import { videos } from "@/content/images";

/** The team's own timelapse of clearing a client's front walkways before a sale. */
export function WorkTimelapse({ id = "work-timelapse", className = "" }: { id?: string; className?: string }) {
  const v = videos.landscaping;
  return (
    <div className={`grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 ${className}`}>
      <Reveal as="figure" className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:mx-0">
        <div className="overflow-hidden border border-border bg-muted">
          <video
            className="block aspect-[9/16] h-auto w-full object-cover"
            controls
            muted
            loop
            playsInline
            preload="none"
            poster={v.poster}
            width={v.width}
            height={v.height}
            aria-label={v.title}
            aria-describedby={`${id}-desc`}
          >
            <source src={v.src} type="video/mp4" />
          </video>
        </div>
        <figcaption className="mt-4 text-sm text-muted-foreground">
          Sped up, no sound.
          <span id={`${id}-desc`} className="sr-only">
            {v.description}
          </span>
          <TextAnchor href={v.sourceUrl} external className="ml-2">
            Watch on Facebook
          </TextAnchor>
        </figcaption>
      </Reveal>
      <Reveal className="lg:col-span-6 lg:col-start-6" delay={120}>
        <p className="eyebrow">On the tools</p>
        <h2 id={id} className="display-section mt-6">
          The front walk, <em>before the photos.</em>
        </h2>
        <div className="mt-8 max-w-xl space-y-6 text-muted-foreground">
          <p>
            Before this Strathroy home went up for sale, the stone walkways out front had grown over
            with grass. So we brought the shovels, cut the edges back, lifted the sod and bagged it
            ourselves.
          </p>
          <p className="text-foreground">It’s not glamorous, but it’s part of the job.</p>
        </div>
      </Reveal>
    </div>
  );
}
