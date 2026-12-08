import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

import { areas, getArea } from "./areas";

describe("Service areas", () => {
  it("has a page for Middlesex County as a whole", () => {
    expect(getArea("middlesex-county")?.status).toBe("published");
    expect(getArea("middlesex-county")?.name).toBe("Middlesex County");
  });

  it("has a page for Strathroy, Mount Brydges and London", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const slug of ["strathroy", "mount-brydges", "london"]) {
      expect(getArea(slug)?.status).toBe("published");
      expect(router.matchRoutes(`/service-areas/${slug}`).at(-1)?.routeId).toBe("/service-areas/$slug");
    }
  });

  it("gives each area its own search title and a description that fits in results", () => {
    expect(new Set(areas.map((a) => a.metaTitle)).size).toBe(areas.length);
    expect(new Set(areas.map((a) => a.metaDescription)).size).toBe(areas.length);
    for (const a of areas) {
      expect(a.metaTitle).toContain(a.name);
      expect(a.metaDescription).toContain(a.name);
      expect(a.metaTitle.length).toBeLessThanOrEqual(60);
      expect(a.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });

  it("names the brokerage on every area page description", () => {
    for (const a of areas) expect(a.metaDescription).toContain("Platinum Key Realty Inc., Brokerage");
  });
});
