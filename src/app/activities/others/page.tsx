import type { Metadata } from "next";
import Link from "next/link";

import { ExternalLink } from "lucide-react";
import { desc, eq } from "drizzle-orm";

import { PageHeader, PageShell, Panel, Section } from "@/components/shared/page-shell";
import { PageEnter } from "@/components/shared/page-enter";
import { Button } from "@/components/ui/button";
import { externalResources } from "@/db/schema";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "其他活动",
  description: "文化中国系列其他主题活动。",
};

export const dynamic = "force-dynamic";
const TYPE_VALUE = "活动-其他活动";
const PAGE_SIZE = 6;

const formatDate = (value: Date | string | null) => {
  if (!value) return "日期待定";
  const date = value instanceof Date ? value : new Date(value);
  return Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" }).format(date);
};

interface ActivitiesOthersPageProps {
  searchParams?: {
    page?: string;
  };
}

export default async function ActivitiesOthersPage({ searchParams }: ActivitiesOthersPageProps) {
  const page = Math.max(1, Number.parseInt(searchParams?.page ?? "1", 10) || 1);
  const offset = (page - 1) * PAGE_SIZE;

  const rows = await db
    .select({
      title: externalResources.title,
      summary: externalResources.summary,
      url: externalResources.url,
      publishedAt: externalResources.publishedAt,
    })
    .from(externalResources)
    .where(eq(externalResources.type, TYPE_VALUE))
    .orderBy(desc(externalResources.publishedAt), desc(externalResources.createdAt))
    .limit(PAGE_SIZE + 1)
    .offset(offset);

  const hasNext = rows.length > PAGE_SIZE;
  const resources = rows.slice(0, PAGE_SIZE);

  return (
    <PageShell>
      <PageEnter>
        <PageHeader
          breadcrumbs={[
            { label: "首页", href: "/" },
            { label: "特色活动", href: "/activities" },
            { label: "其他活动", href: "/activities/others" },
          ]}
          title="特色活动 · 其他"
          subtitle="涵盖工作坊、跨院系联动、公益实践等更多板块，集中展示多元文化交流。"
        />

        <Section
          description="收录工作坊、跨界沙龙与公益实践等专题活动回顾，点击卡片即可阅读全文。"
          title="活动推文 / Special Events"
        >
          {resources.length === 0 ? (
            <Panel className="text-sm text-ink/60">暂无相关活动回顾，敬请期待。</Panel>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {resources.map((item) => (
                <Link
                  key={`${item.title}-${item.url}`}
                  className="group flex h-full flex-col rounded-xl border border-stone bg-canvas/pure p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  href={item.url}
                  prefetch={false}
                  rel="noreferrer"
                  target="_blank"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-ink/60">{formatDate(item.publishedAt)}</p>
                      <h3 className="mt-2 text-base font-serif font-semibold text-ink group-hover:text-primary">{item.title}</h3>
                    </div>
                    <ExternalLink className="mt-1 h-4 w-4 text-ink/50 group-hover:text-primary" />
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{item.summary || "点击查看完整活动报道。"}</p>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            {page <= 1 ? (
              <Button disabled variant="outline">
                上一页
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link prefetch={false} href={`/activities/others?page=${page - 1}`} scroll={false}>
                  上一页
                </Link>
              </Button>
            )}
            <div className="text-sm text-ink/60">第 {page} 页</div>
            {!hasNext ? (
              <Button disabled variant="outline">
                下一页
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link prefetch={false} href={`/activities/others?page=${page + 1}`} scroll={false}>
                  下一页
                </Link>
              </Button>
            )}
          </div>
        </Section>
      </PageEnter>
    </PageShell>
  );
}



