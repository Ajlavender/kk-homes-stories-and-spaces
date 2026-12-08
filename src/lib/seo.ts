import { site } from "@/content/site";

type SeoInput = { title: string; description: string; type?: "website" | "article" };

// Per-page head metadata. No og:image here: the photos are served from
// relative asset paths, so hosting supplies the share preview.
export function seo({ title, description, type = "website" }: SeoInput) {
  const full = title.includes("K&K") ? title : `${title} | ${site.name}`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: description },
  ];
}

export function jsonLd(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

export const brokerageLd = {
  "@type": "RealEstateAgent",
  name: site.brokerage,
  url: site.brokerageUrl,
  telephone: "+1-519-264-1999",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.office.street,
    addressLocality: site.office.locality,
    addressRegion: site.office.region,
    addressCountry: site.office.country,
  },
};

// K&K is a team working under the brokerage, never a brokerage itself.
export const teamLd = {
  "@type": "Organization",
  name: site.name,
  description: site.description,
  slogan: site.statement,
  parentOrganization: brokerageLd,
  address: brokerageLd.address,
  knowsAbout: ["Buying a home", "Selling a home", "Preparing a home for sale", "Residential real estate"],
  areaServed: [...site.serviceArea, "Southwestern Ontario"].map((name) => ({
    "@type": "Place",
    name: `${name}, Ontario, Canada`,
  })),
  sameAs: [site.social.facebook],
};
