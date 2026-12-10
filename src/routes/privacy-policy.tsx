import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { site, telHref } from "@/content/site";
import { registrants } from "@/content/team";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Privacy Policy",
      description:
        "What K&K Real Estate Team collects through this website, why, where it is kept and how to ask us to correct or delete it.",
    }),
  }),
  component: Privacy,
});

function Privacy() {
  const kevin = registrants[0];
  return (
    <LegalPage
      title="Privacy Policy"
      intro="In plain language: what this website collects, why we collect it and what you can ask us to do with it."
      updated="December 8, 2026"
    >
      <h2>Who we are</h2>
      <p>
        This website is operated by {site.name}, a team of registered salespeople with {site.brokerage}
        , in Ontario, Canada. When we say “we” or “us,” that’s who we mean.
      </p>

      <h2>What we collect</h2>
      <p>We only collect personal information when you send it to us through a contact form:</p>
      <ul>
        <li>Your name.</li>
        <li>Your email address, your phone number, or both.</li>
        <li>How you’d prefer to be contacted.</li>
        <li>What your message is about, and the message itself.</li>
        <li>Whether you ticked the optional box to hear from us about listings and events.</li>
      </ul>
      <p>
        Alongside your message we record the page you sent it from, any campaign tags in the web
        address (for example, if you arrived from one of our ads or posts) and a scrambled, one-way
        version of your internet address that we use only to stop automated spam. We cannot turn that
        back into your actual address.
      </p>
      <p>We do not ask for, and do not want, financial details, income or identification through this website.</p>

      <h2>Why we collect it</h2>
      <ul>
        <li>To reply to you and help with what you asked about.</li>
        <li>To keep a record of inquiries so nothing gets missed.</li>
        <li>To protect the form from spam and misuse.</li>
        <li>
          If, and only if, you ticked the optional box: to send you occasional updates about listings
          and community events. You can ask us to stop at any time and we will.
        </li>
      </ul>
      <p>We don’t sell your information and we don’t share it with anyone for their own marketing.</p>

      <h2>Where it’s kept and who can see it</h2>
      <p>
        Inquiries are stored in a secured database provided by our website platform. The website itself
        cannot display them to visitors. They are available to our team and, where needed to serve
        you, to {site.brokerage}. Our service providers may store or process information outside
        Canada.
      </p>

      <h2>Cookies and tracking</h2>
      <p>
        This website does not use advertising cookies or third-party tracking pixels. Typefaces are
        loaded from Google Fonts, which means your browser makes a request to Google when a page
        loads. If we add analytics or similar tools in future, we will update this page first.
      </p>
      <p>
        The home page shows our latest Facebook posts in a box provided by Facebook. When you scroll
        near it, your browser loads that box from Facebook, which may set its own cookies and collect
        information under its own privacy practices.
      </p>
      <p>
        Our podcast episodes are played from YouTube. Nothing is loaded from YouTube until you press
        play; after that, YouTube may set its own cookies and collect information under its own
        privacy practices.
      </p>
      <p>
        Links to Facebook, Google, YouTube and the {site.brokerage} website take you to services with
        their own privacy practices.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiries for as long as we need them to help you and to meet our record-keeping
        obligations as registered salespeople, and then delete them.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see the information we hold about you, ask us to correct it, ask us to delete it
        or withdraw your consent to hear from us. Call {kevin?.fullName} at{" "}
        {kevin?.phone ? <a href={telHref(kevin.phone)}>{kevin.phone}</a> : null}, email{" "}
        {kevin?.email ? <a href={`mailto:${kevin.email}`}>{kevin.email}</a> : null} or use the{" "}
        <Link to="/contact">contact form</Link>.
      </p>
      <p>
        If you’re not satisfied with our answer, you can contact the Office of the Privacy
        Commissioner of Canada.
      </p>

      <h2>Changes</h2>
      <p>If what this website collects changes, this page will change with it, and the date at the top will be updated.</p>
    </LegalPage>
  );
}
