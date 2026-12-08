// Editorial collection for Real Talk and the community journal.
// Only records with status "published" are shown anywhere on the site.
// Direct quotes ("q" blocks) are Kevin's and Levi's own words from the
// Realtor's Corner podcast; everything else is editorial copy drafted from
// that conversation and the published K&K feature.

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "q"; text: string; by: string }
  | { t: "list"; items: string[] };

export type Category =
  | "Real Talk"
  | "Behind the Sold Sign"
  | "Community"
  | "Buying & Selling"
  | "Life at K&K";

export type Story = {
  slug: string;
  home: "real-talk" | "community";
  status: "published" | "draft";
  featured?: boolean;
  category: Category;
  title: string;
  dek: string;
  publishedAt: string; // ISO date
  readMinutes: number;
  author: string;
  body: Block[];
};

const KEVIN = "Kevin Kingma, Sales Representative";
const LEVI = "Levi Kap, Sales Representative";
const TEAM = "K&K Real Estate Team";

const all: Story[] = [
  {
    slug: "real-estate-isnt-a-fashion-show",
    home: "real-talk",
    status: "published",
    featured: true,
    category: "Real Talk",
    title: "Real Estate Isn’t a Fashion Show for Us",
    dek: "Black T-shirts, purple plaid and a truck with tools in the back. Why we show up the way we do.",
    publishedAt: "2026-12-08",
    readMinutes: 3,
    author: TEAM,
    body: [
      { t: "p", text: "If you’ve seen us around, there’s a good chance we were in a K&K T-shirt and a ball cap. That’s about as far as our fashion goes." },
      { t: "p", text: "It isn’t an act, and it isn’t a statement about anyone else. It’s just what makes sense for the day we’re about to have. There might be a listing appointment in the morning, a lawn that needs trimming before the photographer arrives and an offer to work through at eleven at night." },
      { t: "q", text: "I don’t want to show up in a three-piece suit. Our version of working is blue collar. We’re here to help. We can get dirty.", by: KEVIN },
      { t: "h", text: "The work others overlook" },
      { t: "p", text: "Kevin spent sixteen years in construction. Levi bought his first house at nineteen and learned the business from the owner’s side. Between us, we’re handy, and we would rather pick up a blower than point at the leaves." },
      { t: "p", text: "So we clean up the landscaping. We help declutter before photos. We handle the finishing touches that make a home look its best when it counts. We think every home deserves that." },
      { t: "h", text: "The same goes for buyers" },
      { t: "p", text: "Buying a home is a big decision, and people deserve to feel heard while they make it. We’ll tell you what we know about the market, what we see in the house and what we’d be thinking about in your shoes." },
      { t: "p", text: "We’re grateful that people stop us on the street to say hello. We’d like to think it’s because of how we’ve treated people over the years: consistently, humbly and without being afraid to get our hands dirty." },
    ],
  },
  {
    slug: "the-power-of-the-welcome-mat",
    home: "real-talk",
    status: "published",
    category: "Behind the Sold Sign",
    title: "The Power of the Welcome Mat",
    dek: "A thirty-dollar mat from the hardware store, and what it says before anyone opens the door.",
    publishedAt: "2026-12-08",
    readMinutes: 3,
    author: TEAM,
    body: [
      { t: "p", text: "You walk across your own welcome mat every day. After a while you stop seeing it. The same goes for the cobwebs up in the entryway, because you’ve been walking under them for years." },
      { t: "p", text: "A buyer sees all of it in the first ten seconds." },
      { t: "q", text: "When you show up on your first showing, there’s a nice crisp welcome mat. We put down a new welcome mat and they’re like, “Wow.” It’s those little things. So we call it the power of the welcome mat.", by: KEVIN },
      { t: "h", text: "It starts at the curb" },
      { t: "p", text: "When someone pulls up to a house, there has to be some sort of feeling. If things look looked-after, they walk in ready to like the place. If they don’t, that’s the first hurdle, and the buyer hasn’t reached the front door yet." },
      { t: "p", text: "So before a home is photographed or shown, we look at it the way a stranger would. Trim the edges of the lawn. Blow the leaves and the sand off the porch. Take the blower to the cobwebs in the high entry. Put down a fresh mat." },
      { t: "q", text: "We always say less hurdles is just more appealing.", by: KEVIN },
      { t: "h", text: "What it really tells people" },
      { t: "p", text: "A mat is a mat. It won’t sell a house by itself, and we’d never promise that any single touch will change what a home sells for. What it does is tell a buyer that somebody cared about the details here. That’s a good thing to feel before you’ve seen the kitchen." },
    ],
  },
  {
    slug: "the-work-behind-the-sold-sign",
    home: "real-talk",
    status: "published",
    category: "Behind the Sold Sign",
    title: "The Work Behind the Sold Sign",
    dek: "Leaf blowers thirty minutes before the photographer. A heavy hutch out to the garage. A red mixer off a white counter.",
    publishedAt: "2026-12-08",
    readMinutes: 4,
    author: TEAM,
    body: [
      { t: "p", text: "A lot of people picture the process like this: you call a realtor, somebody takes pictures, a sign goes in the ground, it goes on MLS and then it sells." },
      { t: "p", text: "There’s usually a fair bit more to it than that." },
      { t: "q", text: "People can do a good job. We want to do a great job.", by: KEVIN },
      { t: "h", text: "Before the photos" },
      { t: "p", text: "We’ve been out with backpack blowers half an hour before a shoot because the leaves were still coming down. We’ve blown a light November snow off a lawn so it still looked like grass in the pictures." },
      { t: "p", text: "Inside, it’s often about space. In one home there was a big, heavy hutch and an old wooden table taking up most of a room. We asked the owner what she thought about moving them to the garage. She was lovely about it, so the two of us wrestled them out the door and around the house, and put a small round glass table in their place. The whole room opened up." },
      { t: "h", text: "During the photos" },
      { t: "p", text: "We’re there when the photographer is. We move the tea towel off the oven door and the red mixer off the white countertop, because your eye goes straight to it. We change the light bulb that’s out." },
      { t: "h", text: "After it’s listed" },
      { t: "p", text: "If a rural property goes up in January with snow on the ground and it’s still for sale in March, we send the drone back out for new photos. Nobody should be looking at a snowy listing in June." },
      { t: "q", text: "It’s not just sign in the ground and then wait for an offer.", by: LEVI },
      { t: "p", text: "To be clear, we’re not landscapers or contractors, and not every home needs this. When a job calls for an electrician or another trade, we have people we call. But if it needs some trimming, some furniture moved or a bit of touch-up, sure. We’ll do it." },
    ],
  },
  {
    slug: "entrepreneurs-not-influencers",
    home: "real-talk",
    status: "published",
    category: "Real Talk",
    title: "Entrepreneurs, Not Influencers",
    dek: "On followers, views and why the house should be the star of its own video.",
    publishedAt: "2026-12-08",
    readMinutes: 3,
    author: TEAM,
    body: [
      { t: "p", text: "We like social media. It’s where a lot of you found us, and it’s where we show the side of the job most people never see." },
      { t: "p", text: "But we try to keep one thing straight." },
      { t: "q", text: "We have a product. We’re not the product. We’re not influencers, we’re entrepreneurs.", by: KEVIN },
      { t: "h", text: "Show the house" },
      { t: "p", text: "When a home is listed, the video is about the home. We’re happy to say hello at the front door and tell you that you’re going to love the pool. Then we get out of the way." },
      { t: "q", text: "Advertise the house and let your work speak for yourself.", by: KEVIN },
      { t: "p", text: "We’ll still post things that show our personalities. There’s a time and a place. It just isn’t in the middle of someone’s listing." },
      { t: "h", text: "One buyer, not ten thousand views" },
      { t: "p", text: "A big number of views feels good. But you don’t need thousands of people to watch a video. You need the one person who is going to buy your house, and that person is probably local." },
      { t: "p", text: "So most of what we post is work: the before, the after and how we got from one to the other. It isn’t always eye-catching. Sometimes it’s just the two of us helping a client again." },
      { t: "q", text: "We can’t have a new puppy every single week.", by: KEVIN },
      { t: "p", text: "Everybody loves a new puppy. Fewer people click when the puppy is four. We’d rather be the good dog that keeps showing up." },
    ],
  },
  {
    slug: "honest-advice",
    home: "real-talk",
    status: "published",
    category: "Buying & Selling",
    title: "Honest Advice Isn’t Always What You Want to Hear",
    dek: "Why we’d rather tell you what we think than tell you what you’re hoping for.",
    publishedAt: "2026-12-08",
    readMinutes: 3,
    author: TEAM,
    body: [
      { t: "p", text: "The hardest conversation in this business is usually about price. People put years of work and a lot of pride into their homes, and we get that. We have plenty of pride in our own." },
      { t: "p", text: "But when you ask what we think your home is worth, you’re going to get our honest opinion, based on what has actually been selling around you." },
      { t: "q", text: "I’m not going to sugarcoat it. I’m not going to tell you what you necessarily want to hear.", by: LEVI },
      { t: "h", text: "Working with, not for" },
      { t: "q", text: "I don’t want to work for you. I want to work with you.", by: KEVIN },
      { t: "p", text: "That line gets misunderstood once in a while, so here’s what it means. We’re on the same team. You ask a question, we give you a real answer, and then we decide together. If you see it a little differently and we’re in the same ballpark, no problem. Let’s try it." },
      { t: "h", text: "An offer is numbers on paper" },
      { t: "p", text: "The same goes when an offer comes in lower than you hoped. It’s easy to take that personally. Most of the time it isn’t personal at all. Someone wants your house and is finding out where you stand." },
      { t: "p", text: "Our advice is nearly always to answer it. Keep the conversation going. A lot of deals start further apart than anyone would like and end up somewhere both sides can live with." },
      { t: "h", text: "When you’re ready" },
      { t: "p", text: "People ask us when the best time to sell is. Our honest answer is that a good home that’s ready will find its buyer in any season. So take the time to get it ready. We’d rather list a week later and do it properly than rush it for the weekend." },
    ],
  },
  {
    slug: "nobody-wins-alone",
    home: "real-talk",
    status: "published",
    category: "Life at K&K",
    title: "Nobody Wins Alone",
    dek: "A twenty-year age gap, a slow start and a team that found its positions without ever drawing them up.",
    publishedAt: "2026-12-08",
    readMinutes: 3,
    author: TEAM,
    body: [
      { t: "p", text: "There was never a plan for K&K. Levi was a few months into real estate and looking for his footing. Kevin was busy enough to need a hand and, by his own telling, not great at working with others. Someone at the office figured the two of them should talk. Levi liked hockey. That helped." },
      { t: "q", text: "I think it worked so well because it happened organically.", by: LEVI },
      { t: "h", text: "Yep, done" },
      { t: "p", text: "It started small. Could Levi cover an open house? Put up a coming-soon sign? Run a key over to a seller who was locked out? Every time, the answer was the same: yep, done." },
      { t: "p", text: "There are twenty years between them. Some days it feels like brothers, some days more like father and son. The funny part is which one tells the other to slow down." },
      { t: "q", text: "A lot of my weaknesses are his strengths, and vice versa.", by: KEVIN },
      { t: "h", text: "Three positions" },
      { t: "p", text: "Kevin likes to explain the team in hockey terms. He’s the goal scorer. Levi is the playmaker, setting things up and making the pass. Kate is the standout goaltender, keeping everything together." },
      { t: "p", text: "Ask anyone who has played: you don’t win without all three. A goal scorer with nobody passing to him is just a guy standing in the slot. And nobody wins anything without a goalie." },
      { t: "p", text: "That’s how we think about every sold sign. It has three people behind it, along with the photographers, trades and clients who did their part too." },
    ],
  },
  {
    slug: "a-5000-national-anthem",
    home: "community",
    status: "published",
    featured: true,
    category: "Community",
    title: "A $5,000 National Anthem",
    dek: "Two realtors, one anthem and a hockey crowd, all for local mental health.",
    publishedAt: "2026-12-08",
    readMinutes: 2,
    author: TEAM,
    body: [
      { t: "p", text: "We’re realtors, not singers. We want to be upfront about that." },
      { t: "p", text: "But when the chance came up to raise money for the Canadian Mental Health Association by performing the national anthem live at an NPHL hockey game, we said yes. That’s generally how these things go with us." },
      { t: "p", text: "It raised $5,000 for CMHA." },
      { t: "h", text: "Why we said yes" },
      { t: "p", text: "Some fundraising is serious, and it should be. Some of it works because people are having a good time and want to be part of it. Two realtors singing the anthem in front of a hockey crowd falls firmly into the second group." },
      { t: "p", text: "The money came from the people who got behind it. Our part was getting through “O Canada.”" },
      { t: "p", text: "Would we do it again? For local mental health, yes." },
    ],
  },
  {
    slug: "golf-fore-mental-health",
    home: "community",
    status: "published",
    category: "Community",
    title: "Golf Fore Mental Health",
    dek: "An annual day on the course that has become a big part of how this community shows up for local mental health.",
    publishedAt: "2026-12-08",
    readMinutes: 2,
    author: TEAM,
    body: [
      { t: "p", text: "Every year, a lot of good people take a day, pick up their clubs and come out in support of local mental health. Golf Fore Mental Health is an event we’re proud to be part of." },
      { t: "p", text: "Together with the annual tournaments and other community fundraising events, this community has helped raise more than $150,000 for local Canadian Mental Health Association initiatives. That figure comes from the published K&K feature, and we’ll update it here when a new total is confirmed." },
      { t: "p", text: "In 2026, the tournament raised $85,000 for CMHA Thames Valley Addiction and Mental Health Services. The cheque was handed over on July 28." },
      { t: "q", text: "Alone we can do so little. Together we can do so much.", by: "From Kevin’s thank-you to everyone who took part" },
      { t: "h", text: "Look what we accomplished together" },
      { t: "p", text: "We want to be careful about how we say this. We didn’t raise that money. The golfers did, and the volunteers, the local businesses and everyone who bought a ticket or told a friend. We’re grateful to play a part." },
      { t: "h", text: "Want to be part of the next one?" },
      { t: "p", text: "When details for the next tournament are confirmed, they’ll be posted here and on our Facebook page. In the meantime, if you’d like to play, help out or get your business involved, send us a note and we’ll make sure you hear about it first." },
    ],
  },
];

export const stories = all.filter((s) => s.status === "published");

export function getStory(slug: string, home?: Story["home"]) {
  return stories.find((s) => s.slug === slug && (!home || s.home === home));
}

export function storyPath(s: Story) {
  return s.home === "community"
    ? ({ to: "/our-community/$slug", params: { slug: s.slug } } as const)
    : ({ to: "/real-talk/$slug", params: { slug: s.slug } } as const);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
