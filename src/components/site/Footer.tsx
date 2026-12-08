import { Link } from "@tanstack/react-router";

import { areas } from "@/content/areas";
import { images } from "@/content/images";
import { legalNav, primaryNav, realEstateNav, site, telHref } from "@/content/site";
import { registrants } from "@/content/team";

const linkClass = "py-1.5 md:py-0 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export function Footer() {
  return (
    <footer className="theme-charcoal border-t border-border pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="shell py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={images.lockup.src}
              alt={images.lockup.alt}
              width={images.lockup.width}
              height={images.lockup.height}
              loading="lazy"
              className="h-auto w-44"
            />
            <p className="display-sub mt-8 max-w-sm italic">{site.statement}</p>
            <p className="mt-6 max-w-sm text-[0.9375rem] text-muted-foreground">
              Kevin Kingma and Levi Kap are Sales Representatives with {site.brokerage}, serving{" "}
              {site.serviceArea.join(", ")} and the surrounding communities.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="eyebrow">Explore</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {primaryNav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className={linkClass}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow">Real estate</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {realEstateNav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className={linkClass}>
                      {n.label}
                    </Link>
                  </li>
                ))}
                {areas.map((a) => (
                  <li key={a.slug}>
                    <Link to="/service-areas/$slug" params={{ slug: a.slug }} className={linkClass}>
                      {a.name} real estate
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/contact" className={linkClass}>
                    Let’s talk
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow">Get in touch</h2>
              <ul className="mt-5 space-y-4 text-[0.9375rem]">
                {registrants.map((m) => (
                  <li key={m.slug}>
                    <span className="block text-foreground">{m.fullName}</span>
                    {m.phone ? (
                      <a href={telHref(m.phone)} className={linkClass}>
                        {m.phone}
                      </a>
                    ) : null}
                    {m.email ? (
                      <a href={`mailto:${m.email}`} className={`${linkClass} block break-all`}>
                        {m.email}
                      </a>
                    ) : null}
                  </li>
                ))}
                <li>
                  <span className="block text-foreground">Office</span>
                  <a href={telHref(site.brokeragePhone)} className={linkClass}>
                    {site.brokeragePhone}
                  </a>
                </li>
                <li>
                  <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Facebook<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">
          <p className="text-base text-foreground">
            {site.name} · {site.brokerage}
          </p>
          <p className="mt-3 max-w-3xl">
            K&amp;K Real Estate Team is a team of registered salespeople with {site.brokerage}. It is not
            a separate brokerage. Not intended to solicit buyers or sellers currently under contract
            with a brokerage.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className={linkClass}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
