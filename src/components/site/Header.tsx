import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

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

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => (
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
            ))}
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
              className="flex min-h-11 shrink-0 items-center gap-3 px-1 text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-foreground xl:hidden"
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
