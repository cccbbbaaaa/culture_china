import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedAllResourcesBySection } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "新闻场记",
  description: "课程活动记录与新闻推文。",
};

export const dynamic = "force-static";

export default async function CurriculumNewsPage() {
  const resources = await getCachedAllResourcesBySection("curriculum").catch(() => []);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "课程教学", href: "/curriculum" },
            { label: "新闻场记", href: "/curriculum/news" },
          ]}
          subtitle="记录历次课堂研讨、专题讲座与教学现场。"
          title="课程教学 · 新闻场记"
        />

        <Section description="历次课堂研讨与名家讲座回顾。" title="课程新闻 / Course Notes">
          <ResourceFeedClient
            basePath="/curriculum/news"
            emptyText="暂无课程新闻推文。"
            fallbackSummary="点击查看完整课堂回顾。"
            items={resources}
            layout="list"
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
