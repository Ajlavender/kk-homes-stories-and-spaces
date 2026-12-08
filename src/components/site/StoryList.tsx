import { Link } from "@tanstack/react-router";

import { Arrow } from "./primitives";
import { formatDate, storyPath, type Story } from "@/content/stories";
import { cn } from "@/lib/utils";

export function StoryRow({ story, className }: { story: Story; className?: string }) {
  return (
    <Link
      {...storyPath(story)}
      className={cn("group grid gap-3 border-t border-border py-7 md:grid-cols-12 md:gap-8", className)}
    >
      <p className="eyebrow md:col-span-3 md:pt-2">{story.category}</p>
      <div className="md:col-span-8">
        <h3 className="display-sub transition-colors duration-300 group-hover:text-accent-text">{story.title}</h3>
        <p className="mt-3 max-w-2xl text-muted-foreground">{story.dek}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          <time dateTime={story.publishedAt}>{formatDate(story.publishedAt)}</time> · {story.readMinutes} min read
        </p>
      </div>
      <span className="hidden items-start justify-end pt-3 md:col-span-1 md:flex">
        <Arrow />
      </span>
    </Link>
  );
}
