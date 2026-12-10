import { createFileRoute, notFound } from "@tanstack/react-router";

import { StoryNotFound, StoryPage, storyHead } from "@/components/site/StoryPage";
import { getStory } from "@/content/stories";
import { jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/our-community/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const story = getStory(params.slug, "community");
    if (!story) throw notFound();
    return { story };
  },
  head: ({ loaderData }) => {
    const head = storyHead(loaderData?.story);
    if (!head) {
      return {
        meta: [
          ...seo({ title: "Story not found", description: "This story could not be found." }),
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: seo({ title: head.title, description: head.description, type: "article" }),
      scripts: [jsonLd(head.ld)],
    };
  },
  notFoundComponent: () => <StoryNotFound home="community" />,
  component: Page,
});

function Page() {
  const { story } = Route.useLoaderData();
  return <StoryPage story={story} />;
}
