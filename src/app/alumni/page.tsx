import type { Metadata } from "next";
import Link from "next/link";

import { AlumniShowcaseClient } from "@/components/alumni/alumni-showcase-client";
import { PageEnter } from "@/components/shared/page-enter";
import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import {
  getCachedFeaturedAlumniPool,
  getCachedResourcesBySection,
  sampleRandomItems,
} from "@/lib/cached-queries";
import { getResourceTypeLabel } from "@/lib/resource-types";

export const metadata: Metadata = {
  title: "学员风采",
  description: "各期学员风采与校友故事。",
};

export const dynamic = "force-static";

export default async function AlumniPage() {
  const [pool, storiesData] = await Promise.all([
    getCachedFeaturedAlumniPool("zh"),
    getCachedResourcesBySection("stories", 1, 3),
  ]);

  const initialIds = sampleRandomItems(pool, 6).map((item) => item.id);
  const rows = storiesData.resources;

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[{ label: "首页", href: "/" }, { label: "学员风采", href: "/alumni" }]}
          subtitle="汇聚历届文化中国学子风采与校友故事。"
          title="学员风采 / Alumni Showcase"
        />

        <AlumniShowcaseClient
          directoryHref="/alumni/profiles"
          initialIds={initialIds}
          locale="zh"
          pool={pool}
        />

        <Section
          className="mt-12"
          description="历届学员的随笔、人物访谈与专栏精选。"
          title="校友故事 / Stories"
        >
          {rows.length === 0 ? (
            <Panel className="text-sm text-ink/60">暂无校友随笔，敬请期待。</Panel>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {rows.map((item) => (
                  <Link
                    key={`${item.title}-${item.url}`}
                    className="group flex h-full flex-col rounded-xl border border-stone bg-canvas-pure p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    href={item.url}
                    prefetch={false}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <p className="text-xs font-medium text-ink/60">
                      {new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }).format(
                        item.publishedAt ? new Date(item.publishedAt) : new Date()
                      )}
                    </p>
                    <h3 className="mt-2 font-serif text-base font-semibold text-ink group-hover:text-primary">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{item.summary || "点击阅读完整故事。"}</p>
                    <div className="mt-4 text-xs text-ink/55">{getResourceTypeLabel(item.type)}</div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex justify-center">
                <Button asChild size="lg">
                  <Link href="/alumni/stories">查看全部校友故事</Link>
                </Button>
              </div>
            </>
          )}
        </Section>
      </PageEnter>
    </PageShell>
  );
}
