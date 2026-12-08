import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { areas } from "@/content/areas";
import { images } from "@/content/images";
import { primaryNav, realEstateNav, site, telHref } from "@/content/site";
import { registrants } from "@/content/team";
import { cn } from "@/lib/utils";

function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      to="/"
      {...(onNavigate ? { onClick: onNavigate } : {})}
      className="flex min-w-0 items-center gap-3"
      aria-label={`${site.name}, ${site.brokerage} — home`}
    >
      <img
        src={images.mark.src}
        alt=""
        width={images.mark.width}
        height={images.mark.height}
        className="h-11 w-[3.9rem] shrink-0 object-cover sm:h-12 sm:w-[4.25rem]"
      />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="font-display text-[0.95rem] text-foreground sm:text-[1.05rem]">
          K&amp;K Real Estate Team
        </span>
        <span className="text-[0.6875rem] font-medium tracking-wide text-silver sm:text-xs">
          {site.brokerage}
        </span>
      </span>
    </Link>
  );
}

const megaLink =
  "group/item block border-t border-border py-4 transition-colors duration-300 hover:text-accent-text focus-visible:text-accent-text";

/** "Real Estate" in the top bar: the link itself, plus a wide panel of real estate pages and service areas. */
function RealEstateMenu({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  // A short grace period lets the pointer cross from the link down to the panel.
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 220);
  };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => cancelClose, []);

  return (
    <li
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={closeSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
      className="flex items-center gap-1"
    >
      <Link
        to="/real-estate"
        className="nav-line py-2 text-[0.875rem] font-medium tracking-wide text-foreground/85 transition-colors hover:text-foreground"
        activeProps={{ className: "text-foreground", "aria-current": "page" }}
      >
        {label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="real-estate-menu"
        onClick={() => {
          cancelClose();
          setOpen((v) => !v);
        }}
        className="flex h-11 w-7 items-center justify-center text-foreground/85 hover:text-foreground"
      >
        <span className="sr-only">{open ? "Hide" : "Show"} real estate pages and service areas</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className={cn("h-2 w-3 transition-transform duration-300 motion-reduce:transition-none", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        >
          <path d="M1 1.5 6 6.5l5-5" />
        </svg>
      </button>

      <div
        id="real-estate-menu"
        className={cn(
          "absolute inset-x-0 top-full border-y border-border bg-obsidian shadow-card-hover transition-[opacity,translate,visibility] duration-300 motion-reduce:transition-none",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="shell grid grid-cols-12 gap-8 py-10 xl:py-12">
          <div className="col-span-4">
            <p className="eyebrow">Real estate</p>
            <ul className="mt-5 border-b border-border">
              {realEstateNav
                .filter((n) => n.to !== "/service-areas")
                .map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className={megaLink}>
                      <span className="font-display text-xl">{n.label}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div className="col-span-7 col-start-6">
            <div className="flex items-baseline justify-between gap-6">
              <p className="eyebrow">Service areas</p>
              <Link
                to="/service-areas"
                className="text-[0.875rem] font-medium underline-offset-4 hover:text-accent-text hover:underline"
              >
                All service areas
              </Link>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 border-b border-border">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link to="/service-areas/$slug" params={{ slug: a.slug }} className={cn(megaLink, "h-full")}>
                    <span className="font-display text-xl">{a.name}</span>
                    <span className="mt-1 block text-[0.875rem] text-muted-foreground">{a.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let last = window.scrollY;
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const y = window.scrollY;
        setScrolled(y > 24);
        // Tuck away while reading down the page; come back on the first scroll up.
        if (y < 480 || y < last - 4) setTucked(false);
        else if (y > last + 4) setTucked(true);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "site-header theme-dark fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color,translate] duration-500 focus-within:translate-y-0 motion-reduce:transition-none",
        tucked && !open && "-translate-y-full",
        scrolled ? "border-border bg-obsidian/95 backdrop-blur-sm" : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-6 transition-[padding] duration-500",
          scrolled ? "py-3" : "py-4 md:py-5",
        )}
      >
        <Brand />

        <nav aria-label="Primary" className="hidden min-[1100px]:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {primaryNav.map((item) =>
              item.to === "/real-estate" ? (
                <RealEstateMenu key={item.to} label={item.label} />
              ) : (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="nav-line py-2 text-[0.875rem] font-medium tracking-wide text-foreground/85 transition-colors hover:text-foreground"
                  activeProps={{
                    className: "text-foreground",
                    "aria-current": "page",
                  }}
                >
                  {item.label}
                </Link>
              </li>
              ),
            )}
            <li>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center border border-foreground/50 px-5 text-[0.875rem] font-medium tracking-wide text-foreground transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
              >
                Let’s talk
              </Link>
            </li>
          </ul>
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="flex min-h-11 shrink-0 items-center gap-3 px-1 text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-foreground min-[1100px]:hidden"
            >
              <span className="max-[420px]:sr-only">Menu</span>
              <span aria-hidden="true" className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="theme-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-300"
            >
              <Dialog.Title className="sr-only">Site menu</Dialog.Title>
              <div className="shell flex items-center justify-between gap-6 py-4">
                <Brand onNavigate={() => setOpen(false)} />
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="flex min-h-11 shrink-0 items-center gap-3 px-1 text-[0.8125rem] font-medium uppercase tracking-[0.16em]"
                  >
                    Close
                    <span aria-hidden="true" className="relative block h-6 w-6">
                      <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                      <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                    </span>
                  </button>
                </Dialog.Close>
              </div>

              <nav aria-label="Menu" className="shell flex-1 pt-8 pb-10">
                <ul className="border-t border-border">
                  {[{ to: "/", label: "Home" } as const, ...primaryNav, { to: "/contact", label: "Let’s talk" } as const].map(
                    (item, i) => (
                      <li
                        key={item.to}
                        className="menu-item border-b border-border"
                        style={{ animationDelay: `${60 + i * 45}ms` }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setOpen(false)}
                          activeOptions={{ exact: item.to === "/" }}
                          className="flex items-baseline justify-between gap-4 py-4 font-display text-[clamp(1.75rem,6.5vw,2.75rem)] italic leading-tight"
                          activeProps={{ className: "text-accent-text", "aria-current": "page" }}
                        >
                          {item.label}
                          <span className="font-sans text-xs not-italic tracking-[0.16em] text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
                <ul className="menu-item mt-6 flex flex-wrap gap-x-8 gap-y-0 text-[0.9375rem]" style={{ animationDelay: "420ms" }}>
                  {realEstateNav.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="menu-item mt-6 border-t border-border pt-6" style={{ animationDelay: "450ms" }}>
                  <p className="eyebrow">Service areas</p>
                  <ul className="mt-2 flex flex-wrap gap-x-8 text-[0.9375rem]">
                    {areas.map((a) => (
                      <li key={a.slug}>
                        <Link
                          to="/service-areas/$slug"
                          params={{ slug: a.slug }}
                          onClick={() => setOpen(false)}
                          className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                        >
                          {a.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              <div className="menu-item shell border-t border-border py-8" style={{ animationDelay: "480ms" }}>
                <p className="eyebrow">Call or text</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {registrants.map((m) =>
                    m.phone ? (
                      <li key={m.slug}>
                        <a href={telHref(m.phone)} className="flex min-h-11 items-baseline gap-3">
                          <span className="text-muted-foreground">{m.name}</span>
                          <span className="font-display text-xl">{m.phone}</span>
                        </a>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
