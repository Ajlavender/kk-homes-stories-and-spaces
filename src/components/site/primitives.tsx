import { Link, type LinkProps } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { SiteImage } from "@/content/images";
import { telHref } from "@/content/site";
import { team } from "@/content/team";

/** Fades content up once, only if it started below the fold. Content is always in the HTML. */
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

  const style: CSSProperties | undefined =
    state === "in" && delay ? { transitionDelay: `${delay}ms` } : undefined;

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
    <div className={cn("overflow-hidden bg-muted", className)}>
      <img
        src={image.src}
        alt={alt ?? image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", imgClassName)}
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
  "group inline-flex items-center gap-3 border-b border-current pb-1 text-[0.9375rem] font-medium tracking-wide text-foreground transition-colors duration-300 hover:text-accent-text";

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
  children,
  image,
  imagePosition = "object-center",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  image?: SiteImage;
  imagePosition?: string;
}) {
  return (
    <section className="theme-dark relative overflow-hidden">
      <div className={cn("shell grid gap-10 pt-36 pb-16 md:pt-44 md:pb-24", image && "lg:grid-cols-12 lg:items-end lg:gap-16")}>
        <div className={cn(image ? "lg:col-span-7" : "max-w-5xl")}>
          <p className="eyebrow hero-rise">{eyebrow}</p>
          <h1 className="display-page hero-rise mt-6" style={{ animationDelay: "80ms" }}>
            {title}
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
    <section className="theme-dark section-y">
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
