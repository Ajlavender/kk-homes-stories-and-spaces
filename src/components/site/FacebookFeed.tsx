import { useEffect, useRef, useState } from "react";

import { site } from "@/content/site";

// Facebook's own page feed box. It needs no sign-in and always shows the
// newest posts, but Facebook draws it, so it cannot be restyled. It is loaded
// only when the visitor scrolls near it, at the width of its frame (Facebook
// allows 180 to 500 px). The link underneath stays visible if it is blocked.
const HEIGHT = 640;

export function FacebookFeed({ className = "" }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setWidth(Math.max(180, Math.min(500, Math.floor(el.clientWidth))));
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const src =
    width === null
      ? null
      : "https://www.facebook.com/plugins/page.php?" +
        new URLSearchParams({
          href: site.social.facebook,
          tabs: "timeline",
          width: String(width),
          height: String(HEIGHT),
          small_header: "true",
          adapt_container_width: "true",
          hide_cover: "false",
          show_facepile: "false",
        }).toString();

  return (
    <div className={`mx-auto w-full max-w-[500px] ${className}`}>
      <div
        ref={frame}
        className="relative border border-border bg-card text-card-foreground shadow-card"
        style={{ height: HEIGHT }}
      >
        <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-muted-foreground">
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            See our latest posts on Facebook
          </a>
        </p>
        {src ? (
          <iframe
            key={src}
            src={src}
            title={`Latest Facebook posts from ${site.name}`}
            width={width ?? undefined}
            height={HEIGHT}
            loading="lazy"
            scrolling="no"
            allow="encrypted-media; picture-in-picture; web-share"
            className="relative block w-full border-0"
            style={{ height: HEIGHT }}
          />
        ) : null}
      </div>
    </div>
  );
}
