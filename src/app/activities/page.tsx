import type { Metadata } from "next";
import Image from "next/image";

import { ExternalLink } from "lucide-react";

import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { ResourceFeedClient } from "@/components/shared/resource-feed-client";
import { getCachedActivityGallery, getCachedAllResourcesBySection } from "@/lib/cached-queries";

export const metadata: Metadata = {
  title: "特色活动",
  description: "年度论坛、访学交流等特色活动回顾。",
};

export const dynamic = "force-static";

export default async function ActivitiesPage() {
  const [galleryItems, resources] = await Promise.all([
    getCachedActivityGallery().catch(() => []),
    getCachedAllResourcesBySection("activities").catch(() => []),
  ]);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[{ label: "首页", href: "/" }, { label: "特色活动", href: "/activities" }]}
          subtitle="文中人的活动常为自发组织，每个人都可以做一个项目的牵头人。"
          title="特色活动 / Featured Activities"
        />

        <Section title="图库 / Gallery">
          {galleryItems.length === 0 ? (
            <Panel className="text-sm text-ink/60">活动影像整理中，敬请期待。</Panel>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item) => {
                const ratio = item.ratio ?? (item.width && item.height ? item.width / item.height : 4 / 3);
                const paddingTop = `${(1 / ratio) * 100}%`;
                const cardContent = (
                  <>
                    <div className="relative w-full bg-stone/15" style={{ paddingTop }}>
                      <Image
                        alt={item.title}
                        className="object-cover transition duration-300 group-hover:scale-[1.03]"
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        src={item.imageUrl}
                        unoptimized
                      />
                    </div>
                    <div className="space-y-2 px-4 py-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-ink/50">Gallery</p>
                      <h3 className="font-serif text-lg font-semibold text-ink">{item.title}</h3>
                      {item.subtitle ? <p className="text-sm text-ink/70">{item.subtitle}</p> : null}
                      {item.linkUrl ? (
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                          查看详情 <ExternalLink className="h-4 w-4" />
                        </span>
                      ) : null}
                    </div>
                  </>
                );

                if (item.linkUrl) {
                  return (
                    <a
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-3xl border border-stone/40 bg-canvas shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                      href={item.linkUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {cardContent}
                    </a>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-stone/40 bg-canvas shadow-sm"
                  >
                    {cardContent}
                  </div>
                );
              })}
            </div>
          )}
        </Section>

        <Section title="活动列表 / Activity Feed">
          <ResourceFeedClient
            basePath="/activities"
            emptyText="暂无活动回顾，敬请期待。"
            fallbackSummary="点击查看公众号完整内容。"
            items={resources}
            showActionLink
            showTagBadge
          />
        </Section>
      </PageEnter>
    </PageShell>
  );
}
