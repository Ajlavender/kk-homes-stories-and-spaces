import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms-of-use")({
  staticData: { sitemap: true },
  head: () => ({
    meta: seo({
      title: "Terms of Use",
      description:
        "The terms for using the K&K Real Estate Team website, including who we are, what the content is for and what it isn’t.",
    }),
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="A few straightforward things to know about using this website."
      updated="December 8, 2026"
    >
      <h2>Who operates this website</h2>
      <p>
        This website is operated by {site.name}. Kevin Kingma and Levi Kap are Sales Representatives
        registered with {site.brokerage}. {site.name} is a team name used by registrants of that
        brokerage. It is not a separate brokerage.
      </p>

      <h2>General information only</h2>
      <p>
        Everything here is general information about us and about buying and selling real estate. It
        is not legal, financial, mortgage, tax or home-inspection advice, and it isn’t a substitute
        for speaking with the right professional about your own situation.
      </p>
      <p>
        Nothing on this website is a promise or guarantee of any sale price, purchase price, timeline
        or result. Every property and every market is different.
      </p>

      <h2>Not a solicitation</h2>
      <p>
        This website is not intended to solicit buyers or sellers who are currently under contract with
        another brokerage.
      </p>

      <h2>Listings</h2>
      <p>
        This website links to listings on the {site.brokerage} website and does not display listing
        data itself. Listing details can change or contain errors; please confirm anything important
        with us directly. MLS®, Multiple Listing Service® and REALTOR® are trademarks owned or
        controlled by The Canadian Real Estate Association.
      </p>

      <h2>Sending us a message</h2>
      <p>
        Sending a message through this website doesn’t create a client relationship or any obligation
        on either side. How we handle what you send is explained in our{" "}
        <Link to="/privacy-policy">privacy policy</Link>.
      </p>

      <h2>Content and photographs</h2>
      <p>
        The words, photographs and logos on this website belong to {site.name}, {site.brokerage} or
        the people who created them. Please ask before reusing them.
      </p>

      <h2>Links to other websites</h2>
      <p>We link to other websites where it’s helpful. We aren’t responsible for what’s on them.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Ontario and the laws of Canada that apply there.</p>

      <h2>Questions</h2>
      <p>
        If anything here is unclear, <Link to="/contact">get in touch</Link> and we’ll explain it.
      </p>
    </LegalPage>
  );
}
