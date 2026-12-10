import { Link, type LinkProps } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { splitLines } from "@/lib/split-lines";
import { cn } from "@/lib/utils";
import type { SiteImage } from "@/content/images";
import { telHref } from "@/content/site";
import { team } from "@/content/team";

const HEADLINES = ".display-section, .display-hero, .display-page";

/**
 * The one way content arrives on the site. It fades up once, only if it started
 * below the fold; headlines inside rise line by line and photos uncover with a
 * soft wipe. Content is always in the HTML and shows at once for visitors who
 * ask for less motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "figure";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"idle" | "armed" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    const headlines = el.matches(HEADLINES) ? [el] : Array.from(el.querySelectorAll<HTMLElement>(HEADLINES));
    headlines.forEach(splitLines);
    setState("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      style={style}
      className={cn(className, state === "armed" && "reveal-armed", state === "in" && "reveal-in")}
    >
      {children}
    </Tag>
  );
}

/** Two sliding panels uncover the introduction; CSS pins only when the opening fits. */
export function DoorReveal({
  top,
  under,
  underClassName,
}: {
  top: ReactNode;
  under: ReactNode;
  underClassName?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const hold = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const beneath = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const spacer = hold.current;
    const door = sheet.current;
    const next = beneath.current;
    if (!el || !spacer || !door || !next) return;
    // The right panel is visual only: keep one heading and one set of accessible links.
    const twin = door.cloneNode(true) as HTMLDivElement;
    twin.classList.add("door-sheet-right");
    twin.setAttribute("aria-hidden", "true");
    twin.inert = true;
    twin.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    door.after(twin);
    el.setAttribute("data-split", "");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const page = door.firstElementChild;
      el.toggleAttribute("data-flat", !!page && page.scrollHeight > window.innerHeight + 2);
      const run = motion.matches ? spacer.offsetHeight : 0;
      const progress = run ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) : 0;
      el.style.setProperty("--door", progress.toFixed(4));
      el.toggleAttribute("data-open", run > 0 && progress >= 1);
      door.inert = run > 0 && progress >= 1;
      next.inert = run > 0 && progress < 1;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(queue);
    if (door.firstElementChild) observer.observe(door.firstElementChild);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    motion.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      motion.removeEventListener("change", queue);
      twin.remove();
      el.removeAttribute("data-split");
      door.inert = false;
      next.inert = false;
    };
  }, []);

  return (
    <div ref={root} className="door-reveal">
      <div className="door-top-track">
        <div className="door-stage">
          <div ref={sheet} className="door-sheet">{top}</div>
        </div>
      </div>
      <div className="door-under-track">
        <div ref={beneath} className={cn("door-under", underClassName)}>{under}</div>
        <div ref={hold} aria-hidden="true" className="door-hold" />
      </div>
    </div>
  );
}

/**
 * Counts up once to an approved figure when it scrolls into view. The exact
 * approved text is what the page ships with, what it ends on and what screen
 * readers hear.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const match = /^(\D*)([\d,]+)(.*)$/.exec(value);
    if (!el || !match || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    const [, prefix = "", digits = "", suffix = ""] = match;
    const target = Number(digits.replace(/,/g, ""));
    const format = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-CA")}${suffix}`;
    let frame = 0;
    setShown(format(0));

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const started = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(t < 1 ? format(target * eased) : value);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** The standard opening of a section: small label, headline, and an optional note beside it. */
export function SectionHeader({
  eyebrow,
  title,
  id,
  children,
  className,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8", className)}>
      <Reveal className="lg:col-span-7">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="display-section mt-6">
          {title}
        </h2>
      </Reveal>
      {children ? (
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
          {children}
        </Reveal>
      ) : null}
    </div>
  );
}

export function Photo({
  image,
  className,
  imgClassName,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  alt,
}: {
  image: SiteImage;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  alt?: string;
}) {
  return (
    <div className={cn("photo-frame overflow-hidden bg-muted", className)}>
      <img
        src={image.src}
        alt={alt ?? image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", priority && "hero-settle", imgClassName)}
      />
    </div>
  );
}

const actionBase =
  "group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.9375rem] font-medium tracking-wide transition-colors duration-300";

const actionVariants = {
  solid: "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground",
  outline: "border border-foreground/40 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  purple: "bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground",
} as const;

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 10"
      className={cn("h-2.5 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M0 5h22M18 1l4 4-4 4" />
    </svg>
  );
}

type ActionProps = {
  variant?: keyof typeof actionVariants;
  className?: string;
  children: ReactNode;
};

export function ActionLink({
  variant = "solid",
  className,
  children,
  ...link
}: ActionProps & LinkProps) {
  return (
    <Link {...link} className={cn(actionBase, actionVariants[variant], className)}>
      {children}
      <Arrow />
    </Link>
  );
}

export function ActionAnchor({
  variant = "solid",
  className,
  children,
  href,
  external,
}: ActionProps & { href: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(actionBase, actionVariants[variant], className)}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      <Arrow />
    </a>
  );
}

const textLinkClass =
  "link-line group inline-flex items-center gap-3 text-[0.9375rem] font-medium tracking-wide text-foreground transition-colors duration-300 hover:text-accent-text";

export function TextLink({ className, children, ...link }: { className?: string; children: ReactNode } & LinkProps) {
  return (
    <Link {...link} className={cn(textLinkClass, className)}>
      {children}
      <Arrow />
    </Link>
  );
}

export function TextAnchor({
  className,
  children,
  href,
  external,
}: {
  className?: string;
  children: ReactNode;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(textLinkClass, className)}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      <Arrow />
    </a>
  );
}

/** Dark opening band used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  image,
  imagePosition = "object-center",
}: {
  eyebrow: string;
  title: ReactNode;
  /** Optional content above the heading, such as breadcrumbs. */
  lead?: ReactNode;
  children?: ReactNode;
  image?: SiteImage;
  imagePosition?: string;
}) {
  return (
    <section className="theme-dark relative overflow-hidden">
      <div className={cn("shell grid gap-10 pt-36 pb-16 md:pt-44 md:pb-24", image && "lg:grid-cols-12 lg:items-end lg:gap-16")}>
        <div className={cn(image ? "lg:col-span-7" : "max-w-5xl")}>
          {lead ? <div className="mb-10">{lead}</div> : null}
          {/* One H1: the small label says plainly what the page is about, the headline says it our way. */}
          <h1>
            <span className="eyebrow hero-rise block">{eyebrow}</span>
            <span className="display-page hero-rise mt-6 block" style={{ animationDelay: "80ms" }}>
              {title}
            </span>
          </h1>
          {children ? (
            <div
              className="lede hero-rise mt-8 max-w-2xl space-y-5 text-muted-foreground"
              style={{ animationDelay: "160ms" }}
            >
              {children}
            </div>
          ) : null}
        </div>
        {image ? (
          <Photo
            image={image}
            priority
            className="aspect-[4/5] lg:col-span-5"
            imgClassName={imagePosition}
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        ) : null}
      </div>
    </section>
  );
}

/** The understated invitation that closes most pages. */
export function ClosingInvite({
  title = "Let’s talk.",
  children,
  cta = "Get in touch",
}: {
  title?: string;
  children?: ReactNode;
  cta?: string;
}) {
  return (
    <section className="theme-dark section-y border-t border-border">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 className="display-hero">{title}</h2>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={120}>
          <div className="lede space-y-4 text-muted-foreground">
            {children ?? (
              <>
                <p>
                  Thinking about buying or selling? Have a question about the market? Or just want to say
                  hello?
                </p>
                <p>We’d love to hear from you.</p>
              </>
            )}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <ActionLink to="/contact">{cta}</ActionLink>
            <ActionAnchor href={telHref(team[0]?.phone ?? "")} variant="outline">
              Give us a call
            </ActionAnchor>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: LinkProps["to"] }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {item.to ? (
              <Link to={item.to} className="underline-offset-4 hover:text-foreground hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
