import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedAllResourcesByExactType } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "年度论坛",
  description: "文化中国年度论坛历届回顾与精选推文。",
};

export const dynamic = "force-static";
const TYPE_VALUE = "活动-年度论坛";

export default async function ActivitiesForumPage() {
  const resources = await getCachedAllResourcesByExactType(TYPE_VALUE).catch(() => []);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "特色活动", href: "/activities" },
            { label: "年度论坛", href: "/activities/forum" },
          ]}
          subtitle="年度论坛聚焦人文与当代议题，这里汇总每届论坛的嘉宾阵容、议程亮点与精选推文回顾。"
          title="特色活动 · 年度论坛"
        />

        <Section
          description="历届年度论坛主题回顾与嘉宾思想交锋。"
          title="年度论坛推文 / Forum Highlights"
        >
          <ResourceFeedClient
            basePath="/activities/forum"
            emptyText="暂无年度论坛回顾，敬请期待。"
            fallbackSummary="点击查看完整论坛回顾。"
            items={resources}
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
