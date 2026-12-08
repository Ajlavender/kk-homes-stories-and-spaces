// Service areas. One record per community page; every line here is drawn from
// facts the team has supplied (office location, published work clips, photos,
// approved figures). Add local detail only when the team confirms it.

import { images, type SiteImage } from "./images";
import { impact, site } from "./site";

type InternalPath =
  | "/buying"
  | "/selling"
  | "/properties"
  | "/how-we-work"
  | "/our-community"
  | "/our-team"
  | "/contact";

export type AreaFaq = { q: string; a: string; link?: { to: InternalPath; label: string } };

export type Area = {
  slug: string;
  status: "published" | "draft";
  name: string;
  /** The place as written in full, for titles and structured data. */
  place: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string[];
  /** One line for lists of areas. */
  blurb: string;
  image: SiteImage;
  imagePosition?: string;
  local: {
    eyebrow: string;
    title: string;
    body: string[];
    link: { to: InternalPath; label: string };
  };
  faqs: AreaFaq[];
};

const brokerage = site.brokerage;

function sharedFaqs(name: string, alongside: string): AreaFaq[] {
  return [
    {
      q: `Do Kevin and Levi work with buyers and sellers in ${name}?`,
      a: `Yes. Kevin Kingma and Levi Kap are Sales Representatives with ${brokerage}, and ${name} is part of the area they work in, ${alongside}.`,
      link: { to: "/our-team", label: "Meet the team" },
    },
    {
      q: `Where can I see homes for sale in ${name}?`,
      a: `Kevin’s and Levi’s current listings are kept up to date on their ${brokerage} pages, so you never see something that has already sold. Start there, or tell us what you’re looking for.`,
      link: { to: "/properties", label: "See available properties" },
    },
    {
      q: `What is my ${name} home worth?`,
      a: "We’d need to see it to say. We’ll walk through, show you what similar homes have sold for and tell you what we honestly think, even when it isn’t the number you were hoping for. We won’t promise a price we can’t stand behind.",
      link: { to: "/selling", label: "About selling with us" },
    },
    {
      q: "Will you help get my home ready to sell?",
      a: "If it helps and we can do it, we do it: trimming the lawn, clearing the leaves, helping declutter, a bit of touch-up paint. We’re not a contracting company. When a job needs an electrician or another qualified trade, we have good people we call.",
      link: { to: "/how-we-work", label: "See how we work" },
    },
  ];
}

const all: Area[] = [
  {
    slug: "mount-brydges",
    status: "published",
    name: "Mount Brydges",
    place: "Mount Brydges, Ontario",
    metaTitle: "Mount Brydges Real Estate: Buying & Selling with K&K",
    metaDescription:
      "Buying or selling a home in Mount Brydges, Ontario? Kevin Kingma and Levi Kap work from the Platinum Key Realty Inc., Brokerage office on Adelaide Road.",
    headline: "Mount Brydges is home base.",
    intro: [
      `Our office is on Adelaide Road in Mount Brydges, with ${brokerage}. If you’re buying or selling here, you’re dealing with people from just down the road.`,
    ],
    blurb: "Home base. Our office is on Adelaide Road.",
    image: images.jerseys,
    imagePosition: "object-[50%_25%]",
    local: {
      eyebrow: "Find us",
      title: "The office on Adelaide Road.",
      body: [
        `We work from the ${brokerage} office at ${site.office.street}, ${site.office.locality}. The office number is ${site.brokeragePhone}.`,
        "Call first if you’d like to catch us there. Most days we’re out at a showing, on somebody’s lawn or on the phone.",
      ],
      link: { to: "/contact", label: "All the ways to reach us" },
    },
    faqs: [
      ...sharedFaqs("Mount Brydges", "along with Strathroy, London and Middlesex County"),
      {
        q: "Where is the K&K Real Estate Team office?",
        a: `At ${brokerage}, ${site.office.street}, ${site.office.locality}, ${site.office.regionName}. The office number is ${site.brokeragePhone}.`,
        link: { to: "/contact", label: "Contact details" },
      },
    ],
  },
  {
    slug: "strathroy",
    status: "published",
    name: "Strathroy",
    place: "Strathroy, Ontario",
    metaTitle: "Strathroy Real Estate: Buying & Selling with K&K",
    metaDescription:
      "Buying or selling a home in Strathroy, Ontario? Kevin Kingma and Levi Kap of Platinum Key Realty Inc., Brokerage bring honest advice and hands-on preparation.",
    headline: "Strathroy, one front walk at a time.",
    intro: [
      "Strathroy is a short drive from our office in Mount Brydges, and we’ve been known to show up there with shovels before a sign goes in the ground.",
    ],
    blurb: "A short drive from the office, and somewhere we’ve had the shovels out.",
    image: images.shovels,
    local: {
      eyebrow: "On the tools in Strathroy",
      title: "Two flagstone walkways, found again.",
      body: [
        "In July 2026 we were outside a client’s home in Strathroy with shovels, cutting the grass back off two flagstone walkways, bagging the sod and sweeping the stone clean.",
        "It’s the first thing a buyer walks up. We filmed the whole thing.",
      ],
      link: { to: "/how-we-work", label: "Watch the work videos" },
    },
    faqs: [
      ...sharedFaqs("Strathroy", "along with Mount Brydges, London and Middlesex County"),
      {
        q: "Have you done hands-on work at homes in Strathroy?",
        a: "Yes. In July 2026 we cut the grass back off two flagstone walkways at a client’s home in Strathroy, lifted the sod and swept the stone clean. The timelapse is with our other work videos.",
        link: { to: "/how-we-work", label: "Watch the work videos" },
      },
    ],
  },
  {
    slug: "london",
    status: "published",
    name: "London",
    place: "London, Ontario",
    metaTitle: "London, Ontario Real Estate: Buying & Selling with K&K",
    metaDescription:
      "Buying or selling a home in London, Ontario? Kevin Kingma and Levi Kap of Platinum Key Realty Inc., Brokerage offer straight answers and real work.",
    headline: "Big city. Same straight answers.",
    intro: [
      "We work with buyers and sellers across London from our office in Mount Brydges. The approach doesn’t change with the postal code: honest conversations, real work and someone who picks up the phone.",
    ],
    blurb: "The city next door. Same team, same straight answers.",
    image: images.knightsGame,
    local: {
      eyebrow: "Around London",
      title: "You’ll find us at the rink, too.",
      body: [
        "That’s Kevin and Levi rinkside at a London Knights game, each holding a very large stuffed bear.",
        `The people who call us when it’s time to move are the same people we see at the rink and on the golf course. In 2026, Golf Fore Mental Health raised ${impact.golf2026.value} for CMHA Thames Valley Addiction and Mental Health Services.`,
      ],
      link: { to: "/our-community", label: "More about our community" },
    },
    faqs: [
      ...sharedFaqs("London", "along with Mount Brydges, Strathroy and Middlesex County"),
      {
        q: "Do you only work in small towns?",
        a: "No. We work across London as well as Mount Brydges, Strathroy and Middlesex County. It’s the same team and the same way of working wherever the house is.",
        link: { to: "/contact", label: "Get in touch" },
      },
    ],
  },
  {
    slug: "middlesex-county",
    status: "published",
    name: "Middlesex County",
    place: "Middlesex County, Ontario",
    metaTitle: "Middlesex County Real Estate: Buying & Selling with K&K",
    metaDescription:
      "Buying or selling a home in Middlesex County, Ontario? Kevin Kingma and Levi Kap of Platinum Key Realty Inc., Brokerage work across the county, hands-on.",
    headline: "The whole county is our backyard.",
    intro: [
      "Mount Brydges and Strathroy are both in Middlesex County, and so is a lot of our work in between. In town or down a gravel road, it’s the same team and the same way of doing things.",
    ],
    blurb: "The towns, the villages and the roads in between.",
    image: images.kevinSold,
    local: {
      eyebrow: "Around the county",
      title: "More than a decade of driveways.",
      body: [
        "Kevin has been selling real estate around Middlesex County for more than a decade, and most of his work comes from people who have worked with him before or heard about him from someone who has.",
        "Before that he spent sixteen years in construction. It’s why he tends to notice the light that’s out before he notices the listing price.",
      ],
      link: { to: "/our-team", label: "Meet Kevin, Levi and Kate" },
    },
    faqs: [
      ...sharedFaqs("Middlesex County", "including Mount Brydges and Strathroy, as well as London next door"),
      {
        q: "Which Middlesex County communities do you work in?",
        a: "Mount Brydges, where our office is, and Strathroy both have their own pages here. For anywhere else in the county, ask. We’ll tell you honestly whether we’re the right people for it.",
        link: { to: "/contact", label: "Ask us" },
      },
    ],
  },
];

export const areas = all.filter((a) => a.status === "published");

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

// Shown on every community page, with the place name dropped in.
export function areaBuying(name: string) {
  return [
    `Before we look at a single house in ${name}, we talk: what you need, what you’d like and what you’re comfortable spending.`,
    "Then we look at places properly and tell you what we notice, good and bad. Kevin spent sixteen years in construction and Levi has owned property since he was nineteen. For anything structural or technical, we’ll always recommend a qualified home inspector.",
  ];
}

export function areaSelling(name: string) {
  return [
    `Selling in ${name} starts with an honest conversation about what homes like yours have been selling for.`,
    "Then we walk through the way a buyer will. If it helps and we can do it, we roll up our sleeves. We’re in the room when the photos are taken, and we keep you posted until it’s done.",
  ];
}

export const areasFaqs: AreaFaq[] = [
  {
    q: "Which areas does K&K Real Estate Team serve?",
    a: `Kevin Kingma and Levi Kap work with buyers and sellers in ${site.serviceArea.slice(0, 3).join(", ")} and across ${site.serviceArea[3]}, in ${site.region}.`,
  },
  {
    q: "Is K&K Real Estate Team its own brokerage?",
    a: `No. K&K Real Estate Team is a team of registered salespeople with ${brokerage}. Kevin Kingma and Levi Kap are Sales Representatives; Kate is the team’s Executive Assistant.`,
    link: { to: "/our-team", label: "Meet the team" },
  },
  {
    q: "My home isn’t in Mount Brydges, Strathroy or London. Can you still help?",
    a: `If you’re in ${site.serviceArea[3]}, yes. If you’re a little further out, ask. We’ll tell you honestly whether we’re the right people for it.`,
    link: { to: "/contact", label: "Ask us" },
  },
];
