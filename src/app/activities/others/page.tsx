import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedAllResourcesByExactType } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "其他活动",
  description: "文化中国系列其他主题活动。",
};

export const dynamic = "force-static";
const TYPE_VALUE = "活动-其他活动";

export default async function ActivitiesOthersPage() {
  const resources = await getCachedAllResourcesByExactType(TYPE_VALUE).catch(() => []);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "特色活动", href: "/activities" },
            { label: "其他活动", href: "/activities/others" },
          ]}
          subtitle="涵盖工作坊、跨院系联动、公益实践等更多板块，集中展示多元文化交流。"
          title="特色活动 · 其他"
        />

        <Section
          description="工作坊、跨界沙龙与公益实践等多元活动回顾。"
          title="活动推文 / Special Events"
        >
          <ResourceFeedClient
            basePath="/activities/others"
            emptyText="暂无相关活动回顾，敬请期待。"
            fallbackSummary="点击查看完整活动报道。"
            items={resources}
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
