import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { telHref } from "@/content/site";
import { registrants } from "@/content/team";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/accessibility")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Accessibility",
      description:
        "How the K&K Real Estate Team website is built to be usable by everyone, and how to tell us if something isn’t working for you.",
    }),
  }),
  component: Accessibility,
});

function Accessibility() {
  const kevin = registrants[0];
  return (
    <LegalPage
      title="Accessibility"
      intro="We want everyone to be able to use this website and to reach us easily."
      updated="December 8, 2026"
    >
      <h2>What we’re aiming for</h2>
      <p>
        This website has been designed and built with the Web Content Accessibility Guidelines (WCAG)
        2.2, Level AA, as its target. We haven’t had an independent audit, so we’re describing our
        aim and what we’ve built, not claiming a certification.
      </p>

      <h2>What’s been built in</h2>
      <ul>
        <li>Every page can be used with a keyboard, with a visible focus outline.</li>
        <li>A “Skip to content” link is the first thing you reach on every page.</li>
        <li>Headings, landmarks and lists are marked up so screen readers can navigate by them.</li>
        <li>Photographs have text descriptions.</li>
        <li>Form fields have labels, and errors are announced and explained in words.</li>
        <li>Text and background colours are chosen for readable contrast.</li>
        <li>Animation is subtle, and switched off if your device is set to reduce motion.</li>
        <li>Pages reflow for small screens and can be zoomed without losing content.</li>
      </ul>

      <h2>Known limits</h2>
      <p>
        Links to Facebook, Google, YouTube and the brokerage website lead to pages we don’t control,
        and their accessibility may differ. The podcast episodes we show are hosted on YouTube, where
        captions are provided by that platform.
      </p>

      <h2>If something isn’t working for you</h2>
      <p>
        Please tell us. You can call {kevin?.fullName} at{" "}
        {kevin?.phone ? <a href={telHref(kevin.phone)}>{kevin.phone}</a> : null}, email{" "}
        {kevin?.email ? <a href={`mailto:${kevin.email}`}>{kevin.email}</a> : null} or use the{" "}
        <Link to="/contact">contact form</Link>. We’re also happy to share anything on this website
        with you by phone, email or in person.
      </p>
    </LegalPage>
  );
}
