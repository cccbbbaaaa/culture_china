import type { Metadata } from "next";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedAllResourcesByExactType } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "访学交流",
  description: "国内外访学交流活动精彩瞬间。",
};

export const dynamic = "force-static";
const TYPE_VALUE = "活动-访学交流";

export default async function ActivitiesVisitsPage() {
  const resources = await getCachedAllResourcesByExactType(TYPE_VALUE).catch(() => []);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "特色活动", href: "/activities" },
            { label: "访学交流", href: "/activities/visits" },
          ]}
          subtitle="记录国内外访学、实地走访与沉浸式研习的精彩瞬间。"
          title="特色活动 · 访学交流"
        />

        <Section
          description="历届国内外访学交流与文化考察纪实。"
          title="访学交流推文 / Study Visits"
        >
          <ResourceFeedClient
            basePath="/activities/visits"
            emptyText="暂无访学交流回顾，敬请期待。"
            fallbackSummary="点击查看完整访学记录。"
            items={resources}
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
