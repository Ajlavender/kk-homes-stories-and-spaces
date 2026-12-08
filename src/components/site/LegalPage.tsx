import type { ReactNode } from "react";

import { PageHero } from "./primitives";

export function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="The fine print" title={title}>
        <p>{intro}</p>
      </PageHero>
      <section className="theme-light section-y">
        <div className="shell">
          <div className="mx-auto max-w-[44rem] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-14 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-[1.6rem] [&_h2]:leading-tight [&_li]:mb-2 [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6">
            <p className="text-sm text-muted-foreground">Last updated {updated}</p>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
