import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedAllResourcesBySection } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "校友故事",
  description: "校友随笔、访谈与专栏精选。",
};

export const dynamic = "force-static";

export default async function AlumniStoriesPage() {
  const resources = await getCachedAllResourcesBySection("stories").catch(() => []);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "学员风采", href: "/alumni" },
            { label: "校友故事", href: "/alumni/stories" },
          ]}
          subtitle="历届文化中国校友的随笔、访谈与思想记录。"
          title="校友故事 / Stories"
        />

        <Section description="历届校友随笔、人物访谈与专栏精选。" title="精选推文 / Articles">
          <ResourceFeedClient
            basePath="/alumni/stories"
            emptyText="暂无校友故事，敬请期待。"
            fallbackSummary="点击查看完整文章。"
            items={resources}
            showTypeSubtext
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
