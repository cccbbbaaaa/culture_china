import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedAllResourcesBySection } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "课程教学",
  description: "历届课程新闻场记与精选讲座。",
};

export const dynamic = "force-static";

export default async function CurriculumPage() {
  const resources = await getCachedAllResourcesBySection("curriculum").catch(() => []);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[{ label: "首页", href: "/" }, { label: "课程教学", href: "/curriculum" }]}
          subtitle="经典研读、名家讲座与课堂研讨纪实。"
          title="课程教学 / Curriculum"
        />

        <Section description="历次课程研讨、专题讲座与课堂回顾。" title="新闻场记 / Notes">
          <ResourceFeedClient
            basePath="/curriculum"
            emptyText="暂无课程回顾，敬请期待。"
            fallbackSummary="点击查看完整课程回顾。"
            items={resources}
            showTypeSubtext
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
