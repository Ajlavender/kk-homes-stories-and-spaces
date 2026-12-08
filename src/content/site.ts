// Central brand and site settings. Every page reads names, contact details,
// links and approved figures from here so they are only ever changed once.

export const site = {
  name: "K&K Real Estate Team",
  shortName: "K&K",
  brokerage: "Platinum Key Realty Inc., Brokerage",
  brokeragePhone: "519-264-1999",
  brokerageUrl: "https://www.platinumkey.ca/",
  // The brokerage office the team works from, as shown on its public Google listing.
  office: {
    street: "22477 Adelaide Road",
    locality: "Mount Brydges",
    region: "ON",
    regionName: "Ontario",
    country: "CA",
  },
  statement: "Good people. Hard work. Rooted in our community.",
  region: "Southwestern Ontario",
  serviceArea: ["Mount Brydges", "Strathroy", "London", "Middlesex County"],
  description:
    "Kevin, Levi and Kate are a local real estate team with Platinum Key Realty Inc., Brokerage, serving Mount Brydges, Strathroy, London and Middlesex County.",
  social: {
    facebook: "https://www.facebook.com/kkrealestateteam/",
    // Instagram stays empty until the team confirms the profile address.
    instagram: null as string | null,
    google: "https://share.google/foXZSTrAPQ2F70Mvc",
    podcast: "https://www.youtube.com/watch?v=7XoMnimJ7ho",
  },
} as const;

// The team's public Google listing. Reviews shown on the site are read from here.
export const googleListing = {
  placeId: "ChIJkyZB8vsGFA0ROJpCbUtPiyQ",
  name: "Kevin Kingma & Levi Kap – Platinum Key Realty Inc.",
  writeReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJkyZB8vsGFA0ROJpCbUtPiyQ",
} as const;

export const primaryNav = [
  { to: "/our-team", label: "Our Team" },
  { to: "/how-we-work", label: "How We Work" },
  { to: "/our-community", label: "Our Community" },
  { to: "/real-estate", label: "Real Estate" },
  { to: "/real-talk", label: "Real Talk" },
] as const;

export const realEstateNav = [
  { to: "/buying", label: "Buying a home" },
  { to: "/selling", label: "Selling your home" },
  { to: "/properties", label: "Available properties" },
  { to: "/service-areas", label: "Service areas" },
] as const;

// The app-style bar along the bottom of phone screens.
export const tabNav = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/real-estate", label: "Buy & sell", icon: "key" },
  { to: "/service-areas", label: "Areas", icon: "pin" },
  { to: "/our-community", label: "Community", icon: "people" },
  { to: "/contact", label: "Contact", icon: "chat" },
] as const;

export const legalNav = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms-of-use", label: "Terms of Use" },
  { to: "/accessibility", label: "Accessibility" },
] as const;

// Approved, sourced impact figures. Update here only when a new figure is confirmed.
export const impact = {
  cmhaTotal: {
    value: "$150,000+",
    label: "raised with our community for local Canadian Mental Health Association initiatives",
    source: "As reported in the published K&K feature, “Real estate isn’t a fashion show for us.”",
    note: "Raised through annual golf tournaments and community fundraising events.",
  },
  golf2026: {
    value: "$85,000",
    label: "raised at the 2026 Golf Fore Mental Health tournament for CMHA Thames Valley Addiction and Mental Health Services",
    presented: "July 28, 2026",
  },
  caringCupboard: {
    value: "$1,000",
    label: "for the Caring Cupboard",
    presented: "November 19, 2026",
  },
  anthem: {
    value: "$5,000",
    label: "raised for CMHA by singing the national anthem live at an NPHL hockey game",
  },
} as const;

export function telHref(phone: string) {
  return `tel:+1${phone.replace(/\D/g, "")}`;
}
