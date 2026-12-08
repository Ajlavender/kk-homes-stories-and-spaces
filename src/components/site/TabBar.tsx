import { Link } from "@tanstack/react-router";

import { tabNav } from "@/content/site";

const paths: Record<(typeof tabNav)[number]["icon"], string> = {
  home: "M3.5 11.5 12 4l8.5 7.5M6 10v9.5h12V10M10 19.5v-5h4v5",
  key: "M14.5 9.5a4 4 0 1 0-3.6 3.98L9 15.5H7v2H5v2.5h3l5.4-5.6a4 4 0 0 0 1.1-4.9ZM11 8.5h.01",
  pin: "M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 19.5c0-3 2.7-5 6-5s6 2 6 5M16 11a2.5 2.5 0 1 0 0-5M17.5 14.7c2 .5 3.5 2.2 3.5 4.3",
  chat: "M4 5.5h16v11H10l-4.5 3.5v-3.5H4z",
};

/** App-style bar pinned to the bottom of phone screens; the top bar and footer cover larger ones. */
export function TabBar() {
  return (
    <nav
      aria-label="Quick links"
      className="tab-bar theme-dark fixed inset-x-0 bottom-0 z-40 border-t border-border bg-obsidian/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden print:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 px-[max(0.25rem,env(safe-area-inset-left))]">
        {tabNav.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="flex min-h-14 flex-col items-center justify-center gap-1 text-[0.6875rem] font-medium tracking-wide text-muted-foreground transition-colors duration-200 active:text-foreground"
              activeProps={{ className: "text-foreground", "aria-current": "page" }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-[1.375rem] w-[1.375rem]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={paths[item.icon]} />
              </svg>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
