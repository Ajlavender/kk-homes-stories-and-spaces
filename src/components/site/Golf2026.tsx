import { Photo, Reveal, SectionHeader, TextAnchor } from "./primitives";
import { images, videos } from "@/content/images";
import { impact } from "@/content/site";

/** The 2026 Golf Fore Mental Health recap: video, cheque photo and Kevin's thank-you. */
export function Golf2026({
  id = "golf-2026",
  className = "theme-charcoal",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <section className={`${className} section-y`} aria-labelledby={id}>
      <div className="shell">
        <SectionHeader
          id={id}
          eyebrow="Golf Fore Mental Health, 2026"
          title={
            <>
              {impact.golf2026.value}, <br />
              <em>one day on the course.</em>
            </>
          }
        >
          <p className="text-muted-foreground">
            This year’s tournament raised {impact.golf2026.value} for CMHA Thames Valley Addiction
            and Mental Health Services. Thank you to everyone who golfed, volunteered, sponsored and
            showed up.
          </p>
        </SectionHeader>

        <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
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
                aria-describedby={`${id}-video-desc`}
              >
                <source src={videos.golf2026.src} type="video/mp4" />
              </video>
            </div>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground lg:min-h-12">
              <span>
                A short look back at the day.
                <span id={`${id}-video-desc`} className="sr-only">
                  {" "}
                  {videos.golf2026.description}
                </span>
              </span>
              <TextAnchor href={videos.golf2026.sourceUrl} external>
                Watch on Facebook
              </TextAnchor>
            </figcaption>
          </Reveal>
          <Reveal as="figure" className="lg:col-span-5 lg:flex lg:flex-col" delay={120}>
            <Photo
              image={images.cmhaCheque}
              className="relative aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1"
              imgClassName="lg:absolute lg:inset-0"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <figcaption className="mt-4 text-sm text-muted-foreground lg:min-h-12">
              {impact.golf2026.presented}. Handing over the cheque at CMHA Thames Valley.
            </figcaption>
          </Reveal>
        </div>

        <Reveal className="mt-14 lg:mt-16">
          <blockquote className="grid gap-6 border-t border-border pt-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-14">
            <p className="display-section italic lg:col-span-8">
              “Alone we can do so little. Together we can do so much.”
            </p>
            <footer className="text-sm text-muted-foreground lg:col-span-3 lg:col-start-10 lg:pb-2">
              From Kevin’s thank-you to everyone who took part
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
