import shovels from "@/assets/team-shovels.webp.asset.json";
import kevin from "@/assets/kevin-kingma.webp.asset.json";
import levi from "@/assets/levi-kap.webp.asset.json";
import faceoff from "@/assets/jerseys-faceoff.webp.asset.json";
import jerseys from "@/assets/jerseys-portrait.webp.asset.json";
import knightsGame from "@/assets/knights-game.webp.asset.json";
import dressingRoom from "@/assets/knights-dressing-room.webp.asset.json";
import lockup from "@/assets/kk-logo-lockup.webp.asset.json";
import mark from "@/assets/kk-mark.webp.asset.json";
import kevinSold from "@/assets/kevin-sold-sign.webp.asset.json";
import kate from "@/assets/kate.webp.asset.json";
import teamOffice from "@/assets/team-office.webp.asset.json";
import cmhaCheque from "@/assets/cmha-cheque-2026.webp.asset.json";
import caringCupboard from "@/assets/caring-cupboard.webp.asset.json";
import golfPoster from "@/assets/golf-fore-2026-poster.webp.asset.json";
import landscapingPoster from "@/assets/landscaping-timelapse-poster.webp.asset.json";
import landscapingVideo from "@/assets/landscaping-timelapse.mp4.asset.json";
import golfVideo from "@/assets/golf-fore-mental-health-2026.mp4.asset.json";

export type SiteImage = { src: string; width: number; height: number; alt: string };

export const images = {
  shovels: {
    src: shovels.url,
    width: 1179,
    height: 1180,
    alt: "Kevin Kingma and Levi Kap walking up a gravel driveway in K&K shirts and purple plaid, each carrying a shovel.",
  },
  kevin: {
    src: kevin.url,
    width: 960,
    height: 960,
    alt: "Kevin Kingma sitting on a stool beside a wooden bar, smiling, in a blazer and jeans.",
  },
  levi: {
    src: levi.url,
    width: 1170,
    height: 1170,
    alt: "Portrait of Levi Kap smiling in a dark blazer and white shirt.",
  },
  faceoff: {
    src: faceoff.url,
    width: 1200,
    height: 1600,
    alt: "Levi and Kevin in purple K&K hockey jerseys, lined up for a faceoff in the Platinum Key Realty office.",
  },
  jerseys: {
    src: jerseys.url,
    width: 1200,
    height: 1598,
    alt: "Kevin and Levi in purple K&K hockey jerseys and caps, holding hockey sticks in front of the Platinum Key Realty sign.",
  },
  knightsGame: {
    src: knightsGame.url,
    width: 1179,
    height: 1188,
    alt: "Kevin and Levi rinkside at a London Knights game, each holding a large stuffed bear.",
  },
  dressingRoom: {
    src: dressingRoom.url,
    width: 1200,
    height: 1600,
    alt: "Levi and Kevin standing in the London Knights dressing room in K&K caps.",
  },
  kevinSold: {
    src: kevinSold.url,
    width: 1440,
    height: 811,
    alt: "Kevin Kingma on the front lawn of a two-storey house, wearing a tool belt and work gloves, holding a cordless saw in one hand and a red SOLD sign in the other, with a dumpster in the driveway.",
  },
  kate: {
    src: kate.url,
    width: 960,
    height: 960,
    alt: "Black-and-white portrait of Kate smiling in a dark blazer.",
  },
  teamOffice: {
    src: teamOffice.url,
    width: 1280,
    height: 1590,
    alt: "Kevin, Kate and Levi standing together in the Platinum Key Realty office in K&K shirts and caps, Kevin pointing at the ceiling and Kate wearing an oversized K&K medallion.",
  },
  cmhaCheque: {
    src: cmhaCheque.url,
    width: 1600,
    height: 1210,
    alt: "Levi, Kate and Kevin with six others outside the Canadian Mental Health Association Thames Valley office, holding a large cheque for $85,000 dated July 28, 2026, with the memo Golf Fore Mental Health.",
  },
  caringCupboard: {
    src: caringCupboard.url,
    width: 1086,
    height: 815,
    alt: "Kate, Levi and Kevin with five volunteers in a food bank storeroom, holding a large K&K cheque for $1,000 made out to the Caring Cupboard, dated November 19, 2026.",
  },
  lockup: {
    src: lockup.url,
    width: 720,
    height: 570,
    alt: "K&K Real Estate Team logo with Platinum Key Realty Inc., Brokerage.",
  },
  mark: {
    src: mark.url,
    width: 520,
    height: 370,
    alt: "",
  },
} satisfies Record<string, SiteImage>;

// Self-hosted video. Shown without sound; the original is on Kevin's Facebook page.
export const videos = {
  golf2026: {
    src: golfVideo.url,
    poster: golfPoster.url,
    width: 1280,
    height: 720,
    title: "2026 Golf Fore Mental Health",
    description:
      "A 33-second silent recap of the 2026 Golf Fore Mental Health tournament: golfers arriving and playing, the dinner afterwards, and an on-screen total that counts up to $85,000 for CMHA Thames Valley Addiction and Mental Health Services, ending on a thank-you.",
    sourceUrl: "https://www.facebook.com/share/v/1CstHBgrjz/",
  },
  landscaping: {
    src: landscapingVideo.url,
    poster: landscapingPoster.url,
    width: 540,
    height: 960,
    title: "Timelapse: clearing a client’s front walkways",
    description:
      "A 53-second silent timelapse filmed outside a client’s home in Strathroy. Team members in K&K shirts use shovels to cut back the grass that has grown over two flagstone walkways, lift the sod into paper yard-waste bags and sweep the stone clean. It ends on the finished paths leading up to the house.",
    sourceUrl: "https://www.facebook.com/share/r/1EJqxie3N1/",
  },
} as const;
