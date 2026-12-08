import shovels from "@/assets/team-shovels.webp.asset.json";
import kevin from "@/assets/kevin-kingma.webp.asset.json";
import levi from "@/assets/levi-kap.webp.asset.json";
import faceoff from "@/assets/jerseys-faceoff.webp.asset.json";
import jerseys from "@/assets/jerseys-portrait.webp.asset.json";
import knightsGame from "@/assets/knights-game.webp.asset.json";
import dressingRoom from "@/assets/knights-dressing-room.webp.asset.json";
import lockup from "@/assets/kk-logo-lockup.webp.asset.json";
import mark from "@/assets/kk-mark.webp.asset.json";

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
