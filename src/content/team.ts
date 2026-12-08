import { images, type SiteImage } from "./images";

export type TeamMember = {
  slug: string;
  name: string;
  // Only confirmed names and roles are published.
  fullName: string;
  role: string;
  registrant: boolean;
  position: string; // the hockey analogy
  positionLine: string;
  intro: string;
  image: SiteImage | null;
  // Crop classes for the uniform card frame, so each face sits at a similar size and height.
  cardFrame?: string;
  panelLine?: string;
  phone?: string;
  email?: string;
  profileUrl?: string;
  bio: string[];
  strengths: string[];
};

export const team: TeamMember[] = [
  {
    slug: "kevin",
    name: "Kevin",
    fullName: "Kevin Kingma",
    role: "Sales Representative",
    registrant: true,
    position: "The goal scorer",
    positionLine: "Energy, urgency and the relationships that get things across the line.",
    intro:
      "Sixteen years in construction before real estate. Practical, straight to the point and usually in a hurry.",
    image: images.kevin,
    cardFrame: "object-[50%_0%] origin-[50%_10%] scale-[1.5]",
    phone: "519-859-9669",
    email: "kevkings@yahoo.com",
    profileUrl: "https://www.platinumkey.ca/agent/11975/kevin-kingma",
    bio: [
      "Kevin spent sixteen years in construction before he ever put a sign in a lawn. It shows. He walks into a house and sees the missing wall plate, the light that’s out and the cobweb above the front door, and he’d rather fix it than talk about it.",
      "He has been selling real estate around Middlesex County for more than a decade, and most of his work comes from people who have worked with him before or heard about him from someone who has.",
      "He will tell you what he thinks your home is worth, even when it isn’t the number you were hoping for. And by his own admission he is always in a hurry. Levi backs into every parking spot. Kevin finds this painful.",
    ],
    strengths: ["Hands-on know-how", "Straight answers", "A sense of urgency", "Knows just about everybody"],
  },
  {
    slug: "levi",
    name: "Levi",
    fullName: "Levi Kap",
    role: "Sales Representative",
    registrant: true,
    position: "The playmaker",
    positionLine: "Patience, initiative and the eye that catches what a rush would miss.",
    intro:
      "Bought his first house at nineteen. Patient, detail-minded and the first one to knock on a door.",
    image: images.levi,
    cardFrame: "object-[55%_0%] origin-[55%_0%] scale-100",
    phone: "519-671-2379",
    email: "levi.kap@outlook.com",
    profileUrl: "https://www.platinumkey.ca/agent/11976/levi-kap",
    bio: [
      "Levi bought his first house at nineteen. He was heading to college, did the math and figured owning a place and renting it out made more sense than paying rent for a few years. The rental worked out. School, in his words, not so much. Real estate was the logical next step.",
      "He and Kevin didn’t start with a business plan. Levi covered an open house, then put up a sign, then dropped off a key. Every time the answer was “yep, done.” Before long they were simply working together.",
      "Kevin calls him an old soul and says he has more patience than he does. Levi is the one who slows a conversation down, notices the detail and will happily walk up to a stranger’s door and introduce himself.",
    ],
    strengths: ["Patience", "Attention to detail", "Initiative", "Owner and investor’s perspective"],
  },
  {
    slug: "kate",
    name: "Kate",
    fullName: "Kate",
    role: "Executive Assistant",
    registrant: false,
    position: "The goaltender",
    positionLine: "The one keeping everything together behind the play.",
    intro:
      "The organization and day-to-day coordination that keeps the whole team moving.",
    image: images.kate,
    cardFrame: "object-[72%_0%] origin-[68%_8%] scale-[1.15]",
    panelLine: "Nobody scores if nobody’s keeping the net.",
    bio: [
      "Every busy team has someone who keeps it all together. For us, that’s Kate.",
      "While Kevin and Levi are out at showings, on lawns and on the phone, Kate is the reason the details hold. When Kevin describes the team in hockey terms, she’s the standout goaltender, and anyone who has played knows what that position means to a team.",
    ],
    strengths: ["Organization", "Coordination", "Keeping the details straight"],
  },
];

export const registrants = team.filter((m) => m.registrant);
